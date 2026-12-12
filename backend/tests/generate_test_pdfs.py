import os
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors

def create_good_resume(path):
    c = canvas.Canvas(path, pagesize=letter)
    c.setFont("Helvetica-Bold", 16)
    c.drawString(50, 750, "John Doe")
    c.setFont("Helvetica", 10)
    c.drawString(50, 735, "john@example.com | 555-1234 | San Francisco, CA")
    
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, 700, "Summary")
    c.setFont("Helvetica", 10)
    c.drawString(50, 685, "A highly motivated backend engineer with experience in Python and FastAPI.")
    
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, 650, "Experience")
    c.setFont("Helvetica-Bold", 10)
    c.drawString(50, 635, "Software Engineer at TechCorp (Jan 2020 - Present)")
    c.setFont("Helvetica", 10)
    c.drawString(70, 620, "- Built robust backend APIs.")
    
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, 580, "Education")
    c.setFont("Helvetica", 10)
    c.drawString(50, 565, "B.S. in Computer Science, State University, 2019")
    
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, 530, "Skills")
    c.setFont("Helvetica", 10)
    c.drawString(50, 515, "Python, FastAPI, Docker, SQL, Git")
    
    # Keyword stuffing check: tiny white text
    c.setFont("Helvetica", 2)
    c.setFillColorRGB(1, 1, 1)
    c.drawString(50, 10, "keyword stuffing python machine learning blockchain ai")
    
    c.save()

def create_twocolumn_resume(path):
    c = canvas.Canvas(path, pagesize=letter)
    # Header
    c.setFont("Helvetica-Bold", 16)
    c.drawString(50, 750, "Jane Doe")
    c.setFont("Helvetica", 10)
    c.drawString(50, 735, "jane@example.com | 555-5678")
    
    # Left column (x=50)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, 700, "Experience")
    c.setFont("Helvetica", 10)
    c.drawString(50, 680, "Company A")
    c.drawString(50, 665, "Did some work.")
    
    # Right column (x=300)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(300, 700, "Skills")
    c.setFont("Helvetica", 10)
    c.drawString(300, 680, "React, Node.js")
    
    c.drawString(300, 650, "Education")
    c.drawString(300, 630, "Degree in CS")
    
    c.save()

def create_scanned_resume(path):
    # For scanned, we just insert an image that contains text.
    # To keep it simple, we'll draw a rectangle and no text.
    c = canvas.Canvas(path, pagesize=letter)
    c.setFillColorRGB(0.8, 0.8, 0.8)
    c.rect(50, 50, 500, 700, fill=1)
    # Add a tiny bit of text so it's not totally empty, but falls under threshold
    c.setFillColorRGB(0, 0, 0)
    c.drawString(60, 700, "Scanned Image Here")
    c.save()

if __name__ == "__main__":
    out_dir = os.path.dirname(__file__)
    create_good_resume(os.path.join(out_dir, "good_resume.pdf"))
    create_twocolumn_resume(os.path.join(out_dir, "twocol_resume.pdf"))
    create_scanned_resume(os.path.join(out_dir, "scanned_resume.pdf"))
    print("Test PDFs generated.")
