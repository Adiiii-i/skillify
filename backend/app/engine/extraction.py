import os
import json
import logging
from utils.ai_helper import _call_groq_completion, clean_json_string

logger = logging.getLogger(__name__)

async def extract_resume_data(resume_text: str, jd_text: str) -> dict:
    """
    Calls Groq to extract structured JSON data based on extract_v1.txt
    """
    prompt_path = os.path.join(os.path.dirname(__file__), "prompts", "extract_v1.txt")
    with open(prompt_path, "r") as f:
        prompt_template = f.read()
        
    prompt = prompt_template.replace("{resume_text}", resume_text[:8000]).replace("{jd_text}", jd_text[:4000])
    
    try:
        raw_output = await _call_groq_completion(prompt, json_mode=True)
        cleaned = clean_json_string(raw_output)
        data = json.loads(cleaned)
        return data
    except Exception as e:
        logger.error(f"Failed to extract resume data: {e}")
        # Return empty shell to avoid breaking the pipeline
        return {
            "summary": "Resume evaluated deterministically.",
            "resume_projects": [],
            "resume_experience": [],
            "resume_skills_section": [],
            "jd_must_have": [],
            "jd_nice_to_have": [],
            "jd_required_months": 0,
            "strengths": [],
            "weaknesses": [],
            "red_flags": [],
            "gap_plans": []
        }

async def generate_prose(resume_text: str, jd_text: str) -> dict:
    """
    Separate LLM call dedicated to generating cover letter and outreach messages.
    Uses XML tags for robust long-form markdown generation.
    """
    import re
    prompt_path = os.path.join(os.path.dirname(__file__), "prompts", "prose_v1.txt")
    with open(prompt_path, "r") as f:
        prompt_template = f.read()
        
    prompt = prompt_template.replace("{resume_text}", resume_text[:6000]).replace("{jd_text}", jd_text[:3000])
    
    try:
        raw_output = await _call_groq_completion(prompt, json_mode=False)
        print("DEBUG PROSE RAW OUTPUT:\n", raw_output[:1000], "\n...")
        
        # Clean markdown wrappers if any
        import re
        raw_output = re.sub(r"^```(?:xml|markdown)?\s*", "", raw_output, flags=re.IGNORECASE)
        raw_output = re.sub(r"\s*```$", "", raw_output, flags=re.IGNORECASE)

        def extract_tag(tag: str, text: str) -> str:
            match = re.search(f"<{tag}>(.*?)</{tag}>", text, re.DOTALL | re.IGNORECASE)
            return match.group(1).strip() if match else ""
            
        return {
            "tailored_resume": extract_tag("tailored_resume", raw_output) or "Tailored resume generation failed.",
            "cover_letter": extract_tag("cover_letter", raw_output) or "Cover letter generation failed.",
            "outreach_professional": extract_tag("outreach_professional", raw_output) or "Professional outreach generation failed.",
            "outreach_creative": extract_tag("outreach_creative", raw_output) or "Creative outreach generation failed."
        }
    except Exception as e:
        logger.error(f"Failed to generate prose: {e}")
        return {
            "tailored_resume": "Tailored resume generation failed. Please try again.",
            "cover_letter": "Cover letter generation failed. Please try again.",
            "outreach_professional": "Professional outreach generation failed. Please try again.",
            "outreach_creative": "Creative outreach generation failed. Please try again."
        }
