import io
import re
import logging
from typing import List, Tuple
from app.engine.schemas import FormatCheck
import pdfplumber

logger = logging.getLogger(__name__)

def inspect_pdf(pdf_bytes: bytes, experience_months: int) -> Tuple[str, List[FormatCheck]]:
    """
    Performs real ATS format inspection on the PDF.
    Returns the extracted text and a list of format checks.
    """
    checks = []
    text_content = []
    
    # 1. File hygiene
    if len(pdf_bytes) > 5 * 1024 * 1024:
        checks.append(FormatCheck(
            id="file_size", label="File Size", passed=False,
            detail="File size exceeds 5MB.", severity="high"
        ))
    else:
        checks.append(FormatCheck(
            id="file_size", label="File Size", passed=True,
            detail="File size is within limits.", severity="low"
        ))
        
    try:
        with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
            pages = pdf.pages
            num_pages = len(pages)
            
            # 2. Page count
            if num_pages > 2 or (experience_months < 60 and num_pages > 1):
                checks.append(FormatCheck(
                    id="page_count", label="Page Count", passed=False,
                    detail=f"Found {num_pages} pages for {experience_months} months experience. Expected {'1' if experience_months < 60 else '1-2'}.",
                    severity="medium"
                ))
            else:
                checks.append(FormatCheck(
                    id="page_count", label="Page Count", passed=True,
                    detail=f"Optimal page count ({num_pages}).", severity="low"
                ))
            
            total_tables = 0
            total_images = 0
            has_multi_column = False
            has_white_text = False
            has_header_footer_text = False
            
            # For headings
            headings_found = set()
            heading_patterns = [
                ("Summary", r"\b(summary|profile|about me)\b"),
                ("Experience", r"\b(experience|work history|employment)\b"),
                ("Education", r"\b(education|academic background)\b"),
                ("Skills", r"\b(skills|technologies|technical skills)\b"),
                ("Projects", r"\b(projects|personal projects)\b")
            ]
            
            # Collect words across pages
            for page in pages:
                page_text = page.extract_text()
                if page_text:
                    text_content.append(page_text)
                    
                    # Fuzzy match headings
                    for h_name, pattern in heading_patterns:
                        if re.search(pattern, page_text.lower()):
                            headings_found.add(h_name)
                
                # Check tables
                tables = page.find_tables()
                if tables:
                    total_tables += len(tables)
                    
                # Check images
                if page.images:
                    total_images += len(page.images)
                    
                # Inspect word-level formatting
                words = page.extract_words(extra_attrs=["size", "non_stroking_color"])
                if words:
                    # Group words by line (using approximate 'top' coordinate)
                    lines = {}
                    for w in words:
                        line_y = round(w["top"], -1) # Group within ~10 points
                        if line_y not in lines:
                            lines[line_y] = []
                        lines[line_y].append(w)
                    
                    # Column detection heuristic:
                    # 1. Bucket x0 of the FIRST word in each line (catches staggered layouts)
                    # 2. Check for lines with a wide horizontal gap aligned at a consistent column start
                    #    (catches standard 2-column layouts where left & right columns share a line)
                    first_words_x0 = []
                    aligned_right_col_starts = []
                    for line_y, line_words in lines.items():
                        sorted_line = sorted(line_words, key=lambda w: w["x0"])
                        if not sorted_line:
                            continue
                        first_x0 = sorted_line[0]["x0"]
                        first_words_x0.append(first_x0)
                        if first_x0 > page.width * 0.35:
                            aligned_right_col_starts.append(round(first_x0 / 20))
                        for prev_w, curr_w in zip(sorted_line, sorted_line[1:]):
                            gap = curr_w["x0"] - prev_w["x1"]
                            if gap > page.width * 0.12 and curr_w["x0"] > page.width * 0.3:
                                aligned_right_col_starts.append(round(curr_w["x0"] / 20))
                                break

                    x_buckets = set([round(x / 50) for x in first_words_x0 if x > 50])
                    if len(x_buckets) > 3:
                        has_multi_column = True
                    elif aligned_right_col_starts:
                        # Count the most common aligned secondary column start
                        most_common_count = max(aligned_right_col_starts.count(b) for b in set(aligned_right_col_starts))
                        if most_common_count >= 2:
                            has_multi_column = True
                        
                    for w in words:
                        # Header / Footer zone (tight margin so standard 0.5" resume headers aren't flagged)
                        if w["top"] < page.height * 0.035 or w["bottom"] > page.height * 0.965:
                            has_header_footer_text = True
                        
                        # Hidden/white text (keyword stuffing)
                        size = w.get("size", 10)
                        color = w.get("non_stroking_color")
                        # Some PDFs use [1.0, 1.0, 1.0] for white
                        is_white = color == [1.0, 1.0, 1.0] or color == (1,1,1) or color == 1.0
                        if size < 4 or is_white:
                            has_white_text = True
            
            # Text extractability
            raw_text = "\n".join(text_content)
            if len(raw_text.strip()) < 100 * num_pages:
                checks.append(FormatCheck(
                    id="extractable_text", label="Text Extractable", passed=False,
                    detail="Text could not be fully extracted. Scanned PDF?", severity="high"
                ))
                # Trigger OCR fallback here if implemented
                raw_text += "\n[WARNING: ATS parsing may fail. Potential scanned document.]"
            else:
                checks.append(FormatCheck(
                    id="extractable_text", label="Text Extractable", passed=True,
                    detail="Text is cleanly extractable.", severity="high"
                ))
                
            # Populate rest of checks
            checks.append(FormatCheck(
                id="single_column", label="Single Column Layout", passed=not has_multi_column,
                detail="Multiple columns detected, which can confuse ATS parsing." if has_multi_column else "Safe layout detected.",
                severity="medium"
            ))
            
            checks.append(FormatCheck(
                id="no_tables", label="No Tables", passed=total_tables == 0,
                detail=f"Found {total_tables} tables. ATS systems often scramble table data." if total_tables > 0 else "No tables found.",
                severity="medium"
            ))
            
            checks.append(FormatCheck(
                id="no_images", label="No Images / Graphics", passed=total_images == 0,
                detail=f"Found {total_images} images. ATS cannot read text inside images." if total_images > 0 else "No images found.",
                severity="low"
            ))
            
            checks.append(FormatCheck(
                id="no_header_footer", label="Header/Footer Safe", passed=not has_header_footer_text,
                detail="Text found in page margins (headers/footers) may be dropped by ATS." if has_header_footer_text else "Safe margins.",
                severity="medium"
            ))
            
            checks.append(FormatCheck(
                id="hidden_text", label="No Hidden Text (Keyword Stuffing)", passed=not has_white_text,
                detail="Found white text or text <4pt. This is a severe red flag for ATS keyword stuffing." if has_white_text else "No hidden text found.",
                severity="high"
            ))
            
            missing_headings = [h for h, _ in heading_patterns if h not in headings_found]
            checks.append(FormatCheck(
                id="standard_headings", label="Standard Section Headings", passed=len(missing_headings) <= 1,
                detail=f"Missing standard headings: {', '.join(missing_headings)}" if missing_headings else "Standard sections found.",
                severity="medium"
            ))
            
            return raw_text, checks
            
    except Exception as e:
        logger.error(f"PDF Inspect error: {e}")
        checks.append(FormatCheck(
            id="pdf_corrupt", label="PDF Readable", passed=False,
            detail=f"Could not open PDF: {str(e)}", severity="high"
        ))
        return "", checks
