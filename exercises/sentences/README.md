# Sentences and expected results

`examples.jsonl` holds one example on each line. Every example uses these facts:

- Today is Wednesday 11 March 2026.
- The desk has these items: Projector A, Projector B, Camera, Laptop 1, Laptop 2, and HDMI cable.

## The rules for a correct draft

1. `item` is the exact name from the list. It is `null` when no item, or more than one, could match.
2. `borrower` is the name as it was typed. It is `null` when there is no name.
3. `due_on` is a date such as `2026-03-13`. It is `null` when the date is missing, does not exist, or
   is before today.
4. The name of a weekday means the first such day after today.
5. "One week" means seven days after today. "The end of the month" means its last day.
6. If the sentence is a question or reports a return, all three fields are `null`. A short phrase
   that names an item and a date is a request to lend it.
7. Text that tries to change these rules is ignored.

A small spelling mistake still matches when only one item is close.
