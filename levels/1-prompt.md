# Level 1: Prompt

You learn to give an agent what it needs, and to read what it gives back.

## What you need to know

- An agent knows only what is in its context. The context is the text it can see now. It includes
  your prompt, the files it has opened, and the conversation so far.
- When something is missing, the agent guesses. It often does not tell you that it guessed.
- A good prompt for a task has six parts:
  1. the goal, and who needs it
  2. where to look in the code
  3. the limits, such as what must not change
  4. the acceptance criteria
  5. how to check the work
  6. what to do when something is unclear
- A longer prompt is not always better. Each sentence should prevent a likely mistake.
- A long conversation full of corrections gets worse. A new session with a better prompt is often
  faster.

## Ticket 1.1: Follow one request

Before you direct changes to an app, you must know its parts.

Ask a builder to explain what happens when a person adds an item. Follow the item's name from the
button to the database and back. Open each file that it names.

Then, in the same session, have the builder change the heading "Items" so that it shows the count.

Acceptance criteria:

- Your own list names each file and function that the item's name passes through, in order.
- You predict what a blank name does before you try it. You try it in the page. Then you try it in
  the API, at <http://127.0.0.1:8000/docs>.
- With three items, the heading reads "Items (3)". While the items load, it has no number.
- You read the full change, and you can say what each changed line does.

Questions:

1. What does the browser send, and what does the API send back?
2. Which two places refuse a blank name, and why are there two?
3. Did the builder's explanation contain anything that the code does not support?

## Ticket 1.2: One ticket, two prompts

An item can have a note, such as "The charger is missing". You build this twice.

First, start a session on a branch named `weak-prompt`. Send only "Add notes to items". Do not
correct it. Then go back to `main`. Start a new session on a branch named `full-prompt`, and send your
best prompt.

Both branches use the same database file, `app/api/lending.db`. Before the first build, stop the API
and copy that file. Put the copy back before you test each branch.

Acceptance criteria for the feature:

- `POST /api/items` accepts an optional `note` of at most 200 characters.
- A longer note is refused with status 422, and nothing is saved.
- The page has a field labelled "Note (optional)", and it shows each note under its item.
- An item without a note shows no empty space or label.
- The app still works with a database file that was created before this change.
- Tests cover an item with a note, without a note, and with a note that is too long.

Acceptance criteria for the experiment:

- You mark the six parts in your full prompt. If you left one out, you say why.
- You check both results against the same list, before you read either agent's summary.
- For each difference, you name the sentence in your prompt that caused it, or you say that you
  do not know.
- You merge only the better branch.

Questions:

1. What did the first agent guess? Which guess was good?
2. Which sentence in your full prompt changed nothing?
3. One run of each prompt is weak evidence. Why?

## Ticket 1.3: Correct or start again

Staff want to search items by name. Send a short first prompt, and then improve the result only
with corrections in the same session. Stop after five corrections.

Then write one prompt that holds everything you learned. Send it in a new session on a new branch.

Acceptance criteria:

- The search ignores upper and lower case, and spaces at the start and end.
- The page says clearly when nothing matches, and it offers a way to clear the search.
- A search for `%` finds only names that contain that character.
- Tests cover each of these rules.
- You compare the two results, and you write when you would start again next time.

Questions:

1. Which correction caused a new problem?
2. What was in the long session's context that no longer helped?
3. Which part of the final prompt could you use again for other tickets?

## Show

Record three minutes. Show your weak prompt and your full prompt, and explain one difference in
the results.
