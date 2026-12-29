## Ticket 0.2 — Rename an item: Frontend only

### 1. Goal

Add a frontend interaction that allows staff to rename an item on the
Lending desk page.

This is the first stage. The backend and database will be handled later.

### 2. Context

The page currently displays a list of items.

First, inspect the relevant frontend files, including:

- `app/web/src/App.tsx`
- `app/web/src/styles.css`
- `app/web/src/App.test.tsx`

Use the existing project structure and patterns.

### 3. Constraints

- Work only on the frontend for this stage.
- Do not change the backend or database.
- Do not add a rename API call yet.
- Do not disturb the existing add-item and list functionality.
- Follow the app's existing visual style.
- Create a separate CSS file for any new rename-related styles.
- Avoid unrelated changes.

### 4. Acceptance criteria

- When a user right-clicks an item twice quickly, open the rename pop-up
  directly for that item.
- Show the item's current name in an editable field.
- Provide Save and Cancel buttons.
- Clicking Cancel closes the pop-up without changing the item.
- Follow the existing rules for item names:
  - Remove spaces at the beginning and end.
  - Reject an empty or whitespace-only name.
  - Allow a maximum of 80 characters.
  - Allow duplicate names.
- When Save is clicked with a valid name, update the displayed item using
  frontend state only.
- After refreshing the page, the name will return to the value currently
  stored in the database. This is expected until the backend is connected.

### 5. Verification

- Check that the existing add-item and list functionality still work.
- Test opening the pop-up, saving, cancelling, and name validation.
- Run the relevant existing frontend tests.
- Report the files changed, checks performed, and any limitations.
- Provide simple steps for me to test the feature manually.

### 6. Clarification

Do not assume any requirements that are not stated above. If a decision
is needed and the project does not already establish the behavior, stop
and ask me. Explain the question in simple words.