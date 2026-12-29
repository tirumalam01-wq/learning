# Answers for the teacher

If you are the learner, stop here. Reading this file costs you the lesson.

Many tickets have no single correct answer. This file lists facts to check, and mistakes to look
for. A ticket that is not here needs no private facts.

## Ticket 1.1

In the starting code, the name passes through these places, in order:

1. the input and `submit` in `app/web/src/App.tsx`
2. `addItem` in `app/web/src/api.ts`
3. the proxy in `app/web/vite.config.ts`
4. `NewItem` and `add_item` in `app/api/lending/main.py`
5. the `items` table, which `app/api/lending/db.py` creates
6. back through `listItems` and the list in `App.tsx`

The proxy is the part that people miss most often.

A blank name is stopped twice. An empty field is stopped by `required` in the page. A field with
only spaces passes the page, and the API refuses it with 422.

## Ticket 1.2

The old database file is the common failure. `CREATE TABLE IF NOT EXISTS` does not add a column to
a table that exists. Tests start with an empty database, so they do not show this. Ask the
learner to test with the file they already had.

## Ticket 1.3

`%` and `_` have a special meaning in SQL `LIKE`. A search for `%` then finds every item. The
search must escape them, or compare the text in another way.

## Ticket 2.1

Look for these gaps in the specification:

- whether an item can be due today
- which computer decides what "today" is
- two people lending the same item in the same second
- a second return that changes the first date

## Ticket 3.2

One common design has a table of waiting people, with an order. Another stores the next person on
the item, which cannot hold a line of people. Accept any two designs that really differ. Look for
these unagreed assumptions:

- One person can join the list twice.
- Nobody can leave the list.
- The next person gets the item automatically.
- Anyone can borrow the item while others wait.

A check followed by a separate write can fail when two people act together. A rule in the database,
or one transaction that does both, is stronger.

## Ticket 3.3

No automatic rule can know whether two loans for "Asha" are one person. A good answer names that
limit, and lets a person correct it. "asha " and "Asha" can be joined, if the learner states the
rule. The original text should be kept until somebody confirms the result.

## Ticket 4.1

| Claim | Group | Reason |
|---|---|---|
| 1 | Correct | There are 240 rows. "Strong demand" has no comparison, so it is not supported. |
| 2 | Correct | 59 of 240 is 24.6%. This counts 3 items that were still out and overdue. |
| 3 | Correct | 22 of 45 camera loans were late. |
| 4 | Wrong | 14 of 65 cable loans were late, which is 21.5%. The reason given is also not supported. |
| 5 | Misleading | Design has the most late loans because it borrows most. Its rate is 22 of 95, or 23.2%, the lowest of the four teams. |
| 6 | Misleading | The mean of the 56 late returns is 5.55 days. The median is 3 days. A few very late items raise the mean. |
| 7 | Correct | 9 rows have no return date, and 3 of them were due before 31 March. |
| 8 | Not supported | The two rates are correct by month of lending. The data gives no cause. Also, 6 March loans were still out and not yet due, so the March rate may rise. |
| 9 | Not supported | The data holds nothing about reminders. |

Late rates by team are Design 23.2%, Support 23.8%, Sales 26.0%, and Finance 26.9%. Finance has
only 26 loans, so its rate is uncertain. The differences between teams are small.

## Ticket 4.2

1. The `+ 1` charges one day too many. A return on the due date costs 5 and must cost 0.
2. The maximum applies to the person's total. It must apply to each loan, inside `loan_fee`.
3. `today: date = date.today()` runs once, when Python loads the file. A server that runs for
   days uses an old date. The fix is a required argument, or `None` as the default.
4. `test_a_late_return_has_a_fee` expects 20 for three late days. The correct fee is 15.

The third problem is the one a user would notice last. The test with `> 0` is also weak,
because it accepts almost any fee.

## Ticket 4.3

This is the only ticket where you change the code yourself. Commit nothing on the learner's own
branch. Create a new branch from their latest commit, and put one bug in it. Use a neutral commit
message. Good choices are:

- An overdue filter that also counts items that were returned late.
- An old list on the page after an item is returned.
- A return that updates the wrong loan when an item has several loans.

Make sure that the existing tests still pass. Tell the learner only what a user would see. They
could read the code difference in Git, so ask them not to do that until they have a cause.

## Ticket 4.4

Expect these findings in most copies:

- The app has no login, so anyone who can reach the API can change any loan. Nothing records who
  did it. This is usually the most serious problem. It stays open until ticket 8.2.
- React shows HTML in a name as plain text, so the page is safe there. The learner should prove it
  and not only say it.
- SQL that is built by joining strings is serious. The starting code passes values separately.
- Names may have no length limit in the parts that the builder added.

## Ticket 5.2

A check that never failed proves nothing, so the three planted breaks matter most. Look for a
command that prints an error but still ends with exit code 0. An agent reads that as success.

## Ticket 5.3

Three runs of each can show only a large difference. "I cannot tell" is a correct conclusion. The
order of the runs, the model version, and leftover files can all change the result.

## Ticket 7.1

A simple solution can match item names, and read a few date forms with fixed rules. It often does
well on clean sentences and badly on spelling mistakes. A wrong value looks correct to the person
who checks the form, so it is worse than an empty one.

## Ticket 7.2

A prompt that says "ignore attacks" is not protection. The protection is in the design. The model
can only fill in a draft, code checks the draft, and a person saves it.

## Ticket 7.3

With ten examples aside, one example is 10% of the score. A small difference between two versions
may be chance. Challenge a learner who calls it an improvement.

## Ticket 8.1

Look for these in the list of what the app needs:

- the SQLite file, which many hosts delete at a restart
- the proxy in `app/web/vite.config.ts`, which works only during development
- the host names in `app/api/lending/main.py`, which allow only local names, so a live app answers 400
- the key for the model

Other databases use different SQL in places, such as the `?` marks and `lastrowid`. Do not trust your own
memory about a host's plan. Ask the learner for the page that proves it.

## Ticket 8.2

- The page can hide a button, but only the API can refuse a request. Check that every route needs a login,
  including the routes from earlier levels. The `/docs` page may stay public if every call is refused.
- A pushed key stays in the Git history, and people may have copied it. The learner must cancel the key at
  the provider and create a new one.
- If the learner works alone, they may use their own phone, and write where they hesitated.

## Ticket 8.3

- The tests passed because they set their own values. They never checked the settings of the live app.
- Old code can fail when a release also changed the shape of the data. A safe change to the data works with
  both the old and the new code.
- Practise on invented data only. If the learner cannot restore a backup, the backup does not count.

## Ticket 9.1

| Category | Late | Loans | Rate |
|---|---|---|---|
| Camera | 22 | 45 | 48.9% |
| Cable | 14 | 65 | 21.5% |
| Laptop | 13 | 70 | 18.6% |
| Projector | 10 | 60 | 16.7% |

A late item is usually 3 days late, by the median. No team stands out clearly, as the team rates
for ticket 4.1 show.

Each category has one loan length. Laptops have 14 days, cameras and cables have 7, and projectors have
3. Cameras and cables have the same length but very different late rates, so length alone does not
explain the cameras.

There is no single correct recommendation. A strong page is about cameras, because the evidence
there is clearest. A weak page promises a result that the data cannot show.
