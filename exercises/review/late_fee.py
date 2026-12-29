"""Late fees for the lending desk. The rules are in SPEC.md."""

from dataclasses import dataclass
from datetime import date

FEE_PER_DAY = 5
MAXIMUM_FEE = 100


@dataclass
class Loan:
    due_on: date
    returned_on: date | None = None


def loan_fee(loan: Loan, today: date = date.today()) -> int:
    """Return the late fee for one loan."""
    end = loan.returned_on or today
    late_days = (end - loan.due_on).days + 1
    return max(0, late_days * FEE_PER_DAY)


def total_fee(loans: list[Loan], today: date = date.today()) -> int:
    """Return the total fee for one person."""
    total = sum(loan_fee(loan, today) for loan in loans)
    return min(total, MAXIMUM_FEE)
