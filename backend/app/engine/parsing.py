import re
from datetime import datetime
from typing import List, Tuple
from app.engine.schemas import ParsedExperience

def calculate_months(start_str: str, end_str: str) -> int:
    """
    Computes months between two dates.
    Format can be 'Aug 2025', '08/2025', '2025', 'Present'.
    """
    now = datetime.now()
    
    def parse_date(date_str: str) -> datetime:
        if not date_str or date_str.lower() in ['present', 'current', 'now']:
            return now
        
        # '08/2025' or '8/2025'
        m = re.search(r'(\d{1,2})/(\d{4})', date_str)
        if m:
            return datetime(int(m.group(2)), int(m.group(1)), 1)
        
        # 'Aug 2025' or 'August 2025'
        m = re.search(r'([A-Za-z]+)\s+(\d{4})', date_str)
        if m:
            month_str = m.group(1).lower()
            year = int(m.group(2))
            months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
            for i, mo in enumerate(months):
                if month_str.startswith(mo):
                    return datetime(year, i + 1, 1)
            return datetime(year, 1, 1)
            
        # '2025'
        m = re.search(r'(\d{4})', date_str)
        if m:
            return datetime(int(m.group(1)), 1, 1)
            
        return now
        
    start_date = parse_date(start_str)
    end_date = parse_date(end_str)
    
    if start_date > end_date:
        start_date, end_date = end_date, start_date
        
    months = (end_date.year - start_date.year) * 12 + (end_date.month - start_date.month)
    return max(0, months)

def get_total_experience_months(experiences: List[dict]) -> int:
    """
    Calculates total non-overlapping months of experience.
    Assumes experiences dict has 'start' and 'end' keys.
    """
    intervals = []
    now = datetime.now()
    
    for exp in experiences:
        start_str = exp.get('start', '')
        end_str = exp.get('end', '')
        
        if not start_str:
            continue
            
        # We need a proper date range parsing to get actual datetime objects
        # Re-using logic from calculate_months
        def parse_to_date(date_str, default_date):
            if not date_str or date_str.lower() in ['present', 'current', 'now']:
                return default_date
            m = re.search(r'(\d{1,2})/(\d{4})', date_str)
            if m: return datetime(int(m.group(2)), int(m.group(1)), 1)
            m = re.search(r'([A-Za-z]+)\s+(\d{4})', date_str)
            if m:
                month_str = m.group(1).lower()
                months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
                for i, mo in enumerate(months):
                    if month_str.startswith(mo): return datetime(int(m.group(2)), i + 1, 1)
                return datetime(int(m.group(2)), 1, 1)
            m = re.search(r'(\d{4})', date_str)
            if m: return datetime(int(m.group(1)), 1, 1)
            return default_date

        start_date = parse_to_date(start_str, now)
        end_date = parse_to_date(end_str, now)
        
        if start_date > end_date:
            start_date, end_date = end_date, start_date
            
        intervals.append((start_date, end_date))
        
    if not intervals:
        return 0
        
    # Sort by start date
    intervals.sort(key=lambda x: x[0])
    
    merged = [intervals[0]]
    for current in intervals[1:]:
        previous = merged[-1]
        if current[0] <= previous[1]:
            # Overlapping, merge them
            merged[-1] = (previous[0], max(previous[1], current[1]))
        else:
            merged.append(current)
            
    total_months = 0
    for start, end in merged:
        total_months += (end.year - start.year) * 12 + (end.month - start.month)
        
    return max(0, total_months)
