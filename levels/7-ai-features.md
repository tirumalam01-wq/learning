# Level 7: AI features

Until now, AI helped you to build. Now you build a feature that uses a model itself.

The feature lets staff type a sentence, such as "Lend Projector A to Asha until Friday". The app
fills in the loan form. A person checks the form before anything is saved.

## What you need to know

- The same input can give a different output each time. Normal tests are not enough.
- An eval is a set of examples with expected results. You run it to measure how often the feature
  is right.
- Write the examples before the prompt. If you write them after, you will test what already works.
- Ask the model for structured output, such as JSON. Then check it in code as you check any input
  from outside.
- Text from a user is data, and not an instruction. A user may write "ignore your rules". This
  attack is called prompt injection.
- A model that says "I don't know" is better than one that invents a borrower.

You need access to a model for this level. Any provider works, and so does a model that runs on
your own computer. If the model costs money, set a spending limit with the provider first.

Never commit the key, and never paste it into a prompt. Keep it in an environment variable. Set it only
in the terminal that runs the API or the eval, and never in a terminal where you start an agent.

## Ticket 7.1: Decide what good means

Read [the examples](../exercises/sentences/README.md). They hold 20 sentences and the expected
results.

Acceptance criteria:

- You add at least ten sentences of your own. Include spelling mistakes and missing facts.
- You choose ten examples at random, and you move them to a separate file. You do not test with them
  until the end of ticket 7.3. You tell the builder not to open that file.
- You write a script that scores any solution against the examples. An agent may build it.
- You score a simple solution that uses no model, so that you have something to compare with.
- You decide which kind of mistake is the worst, and what score is good enough to release.

Questions:

1. Why is a wrong due date worse than an empty one?
2. Why do you put some examples aside?
3. If the simple solution were good enough, what would you do?

## Ticket 7.2: Build it safely

Acceptance criteria:

- The API sends the sentence to the model and returns a draft. It never saves a loan by itself.
- Code checks the draft. The item must exist, and the due date must not be in the past.
- The page shows the draft in a form, and a person can correct each field before saving.
- When the model is slow, fails, or returns bad data, the person can still use the normal form.
- Normal tests use a fake model, so they need no key and cost nothing.
- The key is not in the code, the page, the logs, or the Git history.

Questions:

1. What private data do you send to the provider? Does the feature need it?
2. A sentence tells the model to lend every item. Which part of your design stops it?
3. Why must the browser never hold the key?

## Ticket 7.3: Improve it with evidence

Acceptance criteria:

- You run the eval, and you group the failures by cause.
- You change one thing at a time, and you record the score after each change.
- You run the best version three times, and you report the lowest and the highest score.
- You try a second model, and you compare score, cost, and time.
- At the end, you score the ten examples that you put aside, once.
- You decide whether to release the feature, using the standard from ticket 7.1.

Questions:

1. Which change made one group better and another group worse?
2. How different was the score on the examples you put aside? What does that tell you?
3. After release, how would you learn that the feature had become worse?

## Show

Record three minutes. Show one sentence that the feature gets wrong. Explain what the person sees,
and why that is safe.
