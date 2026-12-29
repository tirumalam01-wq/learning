# Level 8: Ship

Until now, the app ran only on your computer. Now other people can use it, and you keep it working.

## What you need to know

- To deploy is to put the app on a computer that other people can reach. The company that runs that
  computer is the host.
- An app that works for you depends on things around it. Examples are local files, environment
  variables, and terminals that you opened. Find them before you move the app.
- Many hosts delete local files at each restart. The data then needs its own database service.
- An environment is one place where the app runs, with its own data and keys. You will have three. They
  are your computer, a preview for each change, and the live app.
- Assume that strangers will find any public address.
- A release is safe when you can undo it. Practise that before you need it.
- A free plan has limits and rules. Read what happens when you reach a limit.

You may use any host. It must run the Python API, serve the page, keep keys secret, show logs, and let
you go back to an older version. Vercel for the app and Neon for the database are one possible pair.
Plans change, so read the current rules yourself.

Use only invented people and items in the live app. If a host asks for a payment card, set a spending
limit first, or choose another host.

## Ticket 8.1: Prepare the app to move

Ask a builder to list everything that the app needs from your computer. Then choose where it will run.

Acceptance criteria:

- You check the builder's list against the code, and you add what it missed.
- A table compares two hosts and two database services. It covers the five needs above, the limits, what
  happens at a limit, and who may use the free plan. You link the page that proves each fact.
- Your decision record is at most 200 words, in `progress/8-1-decision.md`. You write it.
- The app on your computer works with the new database, and all the tests pass.
- The tests can never change the live data. You say what prevents it.
- You move your existing data. The number of items, people, and loans is the same before and after.
- The database address and password are not in Git.

Questions:

1. What would happen to the SQLite file on the host that you chose?
2. Which part of the design would be hardest to move to a different host?
3. Which fact did the builder state about a host that its own pages did not support?

## Ticket 8.2: Release it safely

A public app needs a login. Agree the scope of the login first. Then build it, and release the app.

Acceptance criteria:

- Without a login, nobody can read or change loans, or use the feature that calls a model. You prove it
  with direct calls to the live API.
- The login uses a maintained library or service. The app never stores a password as plain text.
- The model feature has a daily limit, so that a stranger or a bug cannot spend your money.
- Each pull request gets a preview. A preview never uses the live data.
- The checks from level 5 must pass before a release.
- Each key is in the host's settings. The preview and the live app have different keys.
- An agent cannot release the app or change live data without your approval.
- The page has a link to the app's source code, because the licence of this repo requires it. If your copy
  is private, put only the `app/` folder and `LICENSE` in a public repo, without your notes.
- Another person lends one item on their own phone, without your help. You write where they hesitated.

Questions:

1. What happens, step by step, between your merge and the new version appearing?
2. A key was pushed to GitHub by mistake. Why is deleting it in a new commit not enough?
3. What works on your computer but could fail only on the host?

## Ticket 8.3: Break it and recover

Create a failure on purpose. Remove one setting that the live app needs, and release that version.

Acceptance criteria:

- An automatic check tells you that the app is broken. You do not learn it by opening the page.
- You find the cause from the logs. The logs hold no keys, passwords, or names of borrowers.
- You go back to the working version, and you write how many minutes it took.
- You delete one invented loan from the live database, and you restore it from a backup.
- You write a report of at most 150 words. It says what happened, who was affected, the cause, and what
  will prevent it.
- You decide whether to keep the app online. If you close it, you also delete its keys and its data.

Questions:

1. Why did your tests not catch the failure?
2. You can go back to the old code. Why might the old code not work with the new data?
3. What would you tell a user while the app is broken?

## Show

Record three minutes. Show the live app, and explain what you would do if it stopped working now. Show
no keys, passwords, or private addresses.
