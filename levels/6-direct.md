# Level 6: Direct

You direct several agents, and you are responsible for the combined result.

## What you need to know

- A brief must work for a reader who has seen nothing else. Another agent does not know what you
  discussed before.
- Two agents help only when their work is independent. If they need the same file, use one agent.
- Agree the contract first. A contract says exactly what one part sends and what the other returns.
- Give each agent its own copy of the code. Git can do this with a worktree, which is a second
  folder for the same repo.
- Use a strong model for judgment, and a cheaper model for simple work. Measure before you decide
  what is simple.
- Your own time is part of the cost.

## Ticket 6.1: Write a brief that works alone

The feature is a history page. It shows every past loan of one item, with the newest first.

Acceptance criteria:

- Your brief is at most 250 words. It holds the goal, the limits, the criteria, and the checks.
- An agent in a new session builds from the brief alone. You add nothing in the chat.
- You check the result before you read the agent's own summary. Then you compare the two.
- You improve the brief and run it again in a new session. You write what improved.
- You save the general part as a template that you can use again.

Questions:

1. What did the agent guess, because your brief did not say it?
2. What did the agent claim that was not true?
3. Which part of the brief belongs in your harness instead?

## Ticket 6.2: Direct two agents at once

Each item gets a category. Staff can filter the list by category, and see how many items of each
category are free.

Acceptance criteria:

- You write the API contract between the two parts before either agent starts. It has an example of a
  request, a response, and an error.
- You set a limit for time or cost before you start. You stop an agent that passes it.
- One agent builds the API, and the other builds the page. They never change the same file.
- Each agent works in its own worktree.
- You merge both parts, and the full feature works with tests.
- You compare the total time with your guess for one agent. You include your own time.

Questions:

1. What did the contract leave out?
2. What went wrong when you joined the parts?
3. When would you not use two agents?

## Ticket 6.3: Judge the reviewers

Two agents in new sessions review your category feature. Use two models, one stronger and one
cheaper. Use two providers if you can.

Acceptance criteria:

- You mark each finding as correct, wrong, or not worth fixing, with a reason.
- You prove each correct finding with a failing test or clear steps.
- A table compares the models by correct findings, wrong findings, and cost.
- You look for a problem that both reviewers missed. You say where you looked and what you found.
- You decide which model you will use for reviews, and you say how sure you are.

Questions:

1. Which finding sounded serious but was not?
2. Both reviewers agreed on something. Does that prove it?
3. Which findings could an automatic check have made?

## Show

Record three minutes. Explain one piece of agent work that you rejected, and why.
