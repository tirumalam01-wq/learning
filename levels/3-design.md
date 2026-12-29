# Level 3: Design

You learn to read a proposed design, find its assumptions, and correct it before it becomes code.

## What you need to know

- Architecture is the set of choices that are expensive to change later. Where data is stored is
  one. The colour of a button is not.
- Read a design with five questions:
  1. What data does it store, and which place is the only correct source for each fact?
  2. What does each part promise to the others?
  3. What happens when a step fails halfway?
  4. What happens when two people do it at the same time?
  5. What will be hard to change in a year?
- Agents often propose more than you need. Ask what could be removed.
- Always ask for two different designs. With only one, you can only agree.
- A decision record is a short page. It says what you chose, what you refused, and why.

## Ticket 3.1: Check a description of your own app

Ask a builder to describe the architecture of your app in one page, with a diagram. Save it as
`progress/3-1-architecture.md`.

Acceptance criteria:

- You mark each statement as correct, wrong, or not proven. You name the file that proves it.
- You add one important fact that the page left out.
- You explain the diagram to the teacher without reading the text.
- The corrected page is short enough to read in two minutes.

Questions:

1. Which part of the app would you lose if one file were deleted?
2. Where is it decided that an item is on loan? Is that decision made in more than one place?
3. What is one fact that the diagram cannot show?

## Ticket 3.2: Choose between two designs

People want to wait for an item that is on loan. When it comes back, the page shows who is next.

Agree the scope first. Then ask a builder for two designs that differ in how they store the data.

Acceptance criteria:

- You ask the five questions about both designs, and you write the answers in a table.
- You find at least one assumption in each design that you did not agree to.
- Your decision record is at most 200 words, in `progress/3-2-decision.md`. You write it.
- The feature is built from your corrected design.
- A test shows what happens when two people join the waiting list at nearly the same time. You remove
  the protection once, and you see the test fail.

Questions:

1. What is the strongest argument for the design you refused?
2. What did you remove from the proposal, and what did that save?
3. What new fact would make you change the decision?

## Ticket 3.3: Change stored data safely

Today the borrower is only text on a loan. "Asha" and "asha " count as two people. Store each
person once, and connect the loans and the waiting list to people.

Acceptance criteria:

- Before any code, the design says what happens to each kind of existing row.
- You make a copy of a database with at least ten loans, including untidy names. You test there.
- The number of loans is the same before and after, and you prove it with a query.
- Running the change twice does no harm.
- You can return to the old data, and you have tried it once.

Questions:

1. Two different people may both be named "Asha". What does your change do with them?
2. What would you lose if the change stopped halfway?
3. Why is it safer to test on a copy than to read the code carefully?

## Show

Record three minutes. Draw one design by hand, and explain what you corrected in it.
