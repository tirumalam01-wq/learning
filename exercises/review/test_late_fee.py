from datetime import date

from late_fee import Loan, loan_fee, total_fee

DUE = date(2026, 3, 10)


def test_an_early_return_is_free():
    assert loan_fee(Loan(DUE, returned_on=date(2026, 3, 8))) == 0


def test_a_late_return_has_a_fee():
    assert loan_fee(Loan(DUE, returned_on=date(2026, 3, 13))) == 20


def test_an_item_still_out_is_charged_up_to_today():
    assert loan_fee(Loan(DUE), today=date(2026, 3, 12)) > 0


def test_the_fee_has_a_maximum():
    assert total_fee([Loan(DUE, returned_on=date(2026, 6, 1))]) == 100
