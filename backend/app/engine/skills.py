import json
import os
import re
from typing import List, Dict, Set

class SkillTaxonomy:
    def __init__(self, data_dir: str = "backend/app/data"):
        self.skills = []
        self.aliases_map = {}
        
        taxonomy_path = os.path.join(data_dir, "skill_taxonomy.json")
        if os.path.exists(taxonomy_path):
            with open(taxonomy_path, "r") as f:
                self.skills = json.load(f)
                
            for skill in self.skills:
                canonical = skill["canonical"].lower()
                self.aliases_map[canonical] = canonical
                for alias in skill.get("aliases", []):
                    self.aliases_map[alias.lower()] = canonical
                    
    def get_canonical(self, skill_name: str) -> str:
        """Returns the canonical name of a skill, or the original if not found."""
        return self.aliases_map.get(skill_name.lower().strip(), skill_name.strip())
        
    def get_implies(self, skill_name: str) -> List[str]:
        """Returns a list of skills implied by the given skill."""
        canonical = self.get_canonical(skill_name)
        for s in self.skills:
            if s["canonical"] == canonical:
                return s.get("implies", [])
        return []
        
    def split_skills(self, skills_str: str) -> List[str]:
        """Splits skills separated by slashes or commas, handling exceptions."""
        if not skills_str:
            return []
            
        # Exception: CI/CD should not be split
        skills_str = skills_str.replace("CI/CD", "CI_CD_PLACEHOLDER")
        skills_str = skills_str.replace("ci/cd", "CI_CD_PLACEHOLDER")
        
        parts = re.split(r'[/,;]', skills_str)
        cleaned = [p.strip().replace("CI_CD_PLACEHOLDER", "CI/CD") for p in parts if p.strip()]
        return cleaned

    def check_evidence(self, canonical_skill: str, resume_text: str, projects_text: str, skills_section_text: str) -> str:
        """
        Determines if a skill is 'proven' (in projects/experience),
        'listed' (only in skills section), or 'missing'.
        """
        # Exact match with word boundaries for C, R, Go, etc.
        def contains_skill(text: str, skill: str) -> bool:
            if not text:
                return False
            # Case-sensitive for short ambiguous names
            if skill.lower() in ["go", "r", "c"]:
                # Force capital letter for these ambiguous skills
                capitalized_skill = skill.capitalize()
                pattern = r'\b' + re.escape(capitalized_skill) + r'\b'
                # Also allow all-caps like GO
                pattern2 = r'\b' + re.escape(skill.upper()) + r'\b'
                return bool(re.search(pattern, text)) or bool(re.search(pattern2, text))
            
            pattern = r'\b' + re.escape(skill.lower()) + r'\b'
            return bool(re.search(pattern, text.lower()))

        # Check all aliases
        aliases_to_check = [canonical_skill]
        for s in self.skills:
            if s["canonical"] == canonical_skill:
                aliases_to_check.extend(s.get("aliases", []))
                break
                
        # Proven if in projects/experience
        for alias in aliases_to_check:
            if contains_skill(projects_text, alias):
                return "proven"
                
        # Listed if in skills section
        for alias in aliases_to_check:
            if contains_skill(skills_section_text, alias):
                return "listed"
                
        # Also check raw text just in case parser failed to separate sections
        # but if it's only in raw text and we don't know where, we assume 'listed'
        for alias in aliases_to_check:
            if contains_skill(resume_text, alias):
                return "listed"
                
        return "missing"
