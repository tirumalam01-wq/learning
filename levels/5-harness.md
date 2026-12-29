# Level 5: Harness

You stop correcting the same mistake by hand. You improve the system around the agent.

## What you need to know

- A harness is everything around the model that shapes its work. It includes instructions, tools,
  tests, checks, and permissions.
- Guides act before the agent works. An instruction file is a guide.
- Sensors act after the agent works, and tell it what is wrong. A test is a sensor.
- A guide can be ignored. An automatic check cannot be ignored if the work must pass it. When a
  rule can become a check, prefer the check.
- Agents read an instruction file in every session. A long file costs money, and agents follow it
  less well. Remove a line if nothing goes wrong without it.
- Never store facts that change often, such as prices or version numbers.
- Changing a harness without measuring it is guessing.

## Ticket 5.1: Write rules from real mistakes

Read all your notes. Find the mistakes that agents made more than once.

Then improve `app/AGENTS.md`. You decide what it says. An agent may help with the wording.

Acceptance criteria:

- The file has at most 40 lines.
- It says how to run and check the app, and what an agent must not change.
- Each other rule prevents a mistake from your notes. You can name the ticket.
- You remove any rule that a good agent already follows without being told.
- A new builder session follows the rules on a small task, and you confirm it.

Questions:

1. Which rule did you leave out, and why?
2. Which rule did the agent ignore? What will you do about it?
3. What belongs in this file, and what belongs in a single prompt?

## Ticket 5.2: Turn rules into checks

Create one command that runs every check for the app. An agent must be able to run it and
understand the result.

Acceptance criteria:

- The command runs the tests, the type check, and a linter, for both parts of the app. A linter is
  a tool that finds likely mistakes without running the code.
- At least one rule from ticket 5.1 is now an automatic check. You removed it from the file.
- You break the code in three ways, and the command fails each time.
- Each failure message says what is wrong and where.
- `app/AGENTS.md` tells the agent to run the command before it says the work is finished.
- A GitHub Action in your copy also runs the command on each pull request. The agent cannot skip it.
  You see it stop one bad change. A fork may need Actions turned on first, in its "Actions" tab. A
  private copy has a monthly limit of free minutes.

Questions:

1. How do you know that a check can fail?
2. Which of your rules can never become an automatic check?
3. What happens if the command takes ten minutes?

## Ticket 5.3: Measure your harness

Find out whether your harness helps. Use the same small task and the same prompt each time.

Run it three times with the harness, and three times with the `app/AGENTS.md` from the start of
the course. Use a new session and a clean branch for each run. This uses paid credits, so choose a
task that takes a few minutes.

Acceptance criteria:

- You write the criteria and your prediction before the first run.
- You record, for each run, the criteria met, the corrections needed, and the cost if you can see
  it.
- You do not change the task after you see a result.
- You state one conclusion, and one reason to doubt it.
- You say what you will keep, remove, or test next. "The result cannot decide" is a valid answer.

Questions:

1. Why is one run of each not enough? Are three enough?
2. What else changed between the runs?
3. What result would have shown that your harness is useless?

## Ticket 5.4: Set the limits

Decide what an agent may do without asking you. Then apply the decision in your tool's settings.

Acceptance criteria:

- A table lists reading, editing, running tests, adding packages, using the network, deleting,
  and pushing code. For each, you allow it, require a question, or refuse it.
- Each decision has a reason. Consider how hard it is to undo.
- The agent cannot read your secret keys.
- You test one refused action, and you see it stop.

Questions:

1. An agent reads a web page that tells it to delete files. What stops it?
2. Which limit is only an instruction, and which one does the tool enforce?
3. What becomes unsafe when you approve every question without reading it?

## Show

Record three minutes. Explain one mistake that your harness now prevents, and prove it.
