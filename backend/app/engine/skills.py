import json
import os
import re
from pathlib import Path
from typing import List, Dict, Optional, Set


_DEFAULT_DATA_DIR = str(Path(__file__).resolve().parent.parent / "data")


class SkillTaxonomy:
    def __init__(self, data_dir: Optional[str] = None):
        self.skills = []
        self.aliases_map = {}

        resolved_dir = data_dir or _DEFAULT_DATA_DIR
        taxonomy_path = os.path.join(resolved_dir, "skill_taxonomy.json")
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
        # Exact match with token boundaries (handling non-word symbols like C++, C#, .NET)
        def contains_skill(text: str, skill: str) -> bool:
            if not text:
                return False
            # Case-sensitive for short ambiguous names
            if skill.lower() in ["go", "r", "c"]:
                capitalized_skill = skill.capitalize()
                boundary_left = r'(?<![A-Za-z0-9_+#.])'
                boundary_right = r'(?![A-Za-z0-9_+#])'
                pattern = boundary_left + re.escape(capitalized_skill) + boundary_right
                pattern2 = boundary_left + re.escape(skill.upper()) + boundary_right
                return bool(re.search(pattern, text)) or bool(re.search(pattern2, text))

            pattern = r'(?<![A-Za-z0-9_])' + re.escape(skill.lower()) + r'(?![A-Za-z0-9_+#])'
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
