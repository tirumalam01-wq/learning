# Level 2: Scope

You learn to settle what is wanted before an agent builds it.

## What you need to know

- A request says what somebody asked for. A specification says what will be true when the work is
  finished. The gap between them is where most wrong software comes from.
- You can ask an agent to interview you. Tell it to ask one question at a time, and to build
  nothing until you agree.
- An agent that writes a specification fills the gaps with assumptions. Ask it to list them. Then
  mark each one as correct, wrong, or unknown.
- Good criteria can be checked. "It should be fast" cannot. "The list appears within one second
  with 500 items" can.
- A scope also says what is not included.

## Ticket 2.1: Let the agent interview you

The request is: "Staff need to record who has an item, when it is due back, and when it returns."

You are the person who decides. Ask a builder to interview you and then write a specification.

Acceptance criteria for the specification:

- You answer at least eight questions. You add at least two that the agent did not ask.
- It is at most 300 words, in `progress/2-1-spec.md`. The agent may write it.
- It includes a list of the agent's assumptions. You have marked each one, and you say how you know.
- It says what happens with a blank borrower, a due date in the past, and an item that does not
  exist. It also covers an item already on loan, and a second return of the same loan.
- It names at least two things that are not included.

Acceptance criteria for the feature:

- A builder in a new session builds it from the specification alone.
- Old loans stay in the database after a return.
- Tests cover each case in the specification.

Questions:

1. Which assumption was wrong, and what would have happened if you had missed it?
2. Which question should the agent have asked, but did not?
3. Why does the API need its own check when the page already disables a button?

## Ticket 2.2: Interview somebody else

The request is: "People keep forgetting to bring things back. Can you do something about it?"

The teacher plays the person who asked. It answers only what you ask. You run this interview
yourself, without a builder.

Acceptance criteria:

- You ask at least five questions before you suggest any feature.
- You write the problem in two sentences that do not mention a solution.
- You offer two solutions of different sizes, and you recommend one.
- The requester agrees to your specification before a builder starts.
- The finished feature has tests, including an item that is due today.

Questions:

1. Which answer changed your mind about what to build?
2. What did you decide not to build?
3. How do your tests stay correct tomorrow?

## Ticket 2.3: The request changes

Ask the teacher for the third request. Tell the teacher when the first part works. The requester then
changes the request.

Acceptance criteria:

- You explain in at most five sentences what the change affects.
- You offer a choice. It says what can be ready first, and what must wait.
- You update the specification before you tell the builder anything.
- The finished work matches the last agreement, and not the first request.

Questions:

1. What work did the change waste, and could you have avoided it?
2. How do you say "not now" without saying "no"?
3. What happens when the code changes and the specification does not?

## Show

Record three minutes. Take one short request, and explain how your questions changed the result.
