import pytest
from app.engine.parsing import calculate_months, get_total_experience_months

def test_calculate_months():
    # 3 months: Aug, Sep, Oct
    assert calculate_months("Aug 2025", "Oct 2025") == 2
    assert calculate_months("08/2025", "10/2025") == 2
    
def test_overlapping_experience():
    exp = [
        {"start": "Jan 2023", "end": "Dec 2023"}, # 11 months
        {"start": "Jun 2023", "end": "Feb 2024"}, # overlap
    ]
    # Total span: Jan 2023 to Feb 2024 = 13 months
    assert get_total_experience_months(exp) == 13
    
def test_missing_dates():
    exp = [
        {"start": "", "end": "Dec 2023"},
    ]
    assert get_total_experience_months(exp) == 0
