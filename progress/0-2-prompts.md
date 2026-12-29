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





backend

## Ticket 0.2 — Backend support for renaming an item

### 1. Goal

Add backend support for renaming an existing item in the Lending desk app.

This is the backend stage only. The frontend will be connected to the
backend in a later stage.

### 2. Context

First, inspect the existing backend code and tests:

- `app/api/lending/main.py`
- `app/api/lending/db.py`
- `app/api/tests/test_items.py`

The earlier analysis found that items are stored in SQLite and that no
rename endpoint currently exists. Follow the project's existing patterns
for database access, validation, and errors.

Before making changes, verify that the current branch is
`ticket-0-2-rename-backend`. If it is not, stop and tell me.

### 3. Constraints

- Change only the backend and its tests.
- Do not modify the frontend or connect it to the API yet.
- Keep the existing add-item and list-item behavior working.
- Keep the item's existing ID when its name changes.
- Avoid unrelated changes and unnecessary database schema changes.
- Do not commit, push, or create a pull request.

### 4. Acceptance criteria

- Add `PATCH /api/items/{id}` to rename an existing item.
- Save the new name in the existing SQLite database.
- Follow the existing name rules:
  - Trim spaces from the beginning and end.
  - Reject empty or whitespace-only names.
  - Allow a maximum of 80 characters.
  - Allow duplicate names.
- Return a 404 response if the item does not exist.
- On success, return HTTP status 200 with:

  `{"message": "Item renamed successfully"}`

- On failure, return an appropriate error response following the project's
  existing patterns and established API practices. If no suitable pattern
  exists and a decision is needed, ask me.
- After a successful rename, fetching the item list should show the new name.

### 5. Verification

- Add backend tests for successful renaming, name validation, duplicate
  names, and a missing item ID.
- Run the backend tests and report the results.
- Explain how I can test the endpoint manually using the API documentation.
- Report the files changed, checks performed, results, and any limitations.

### 6. Clarification

Do not assume unstated requirements. If a decision is needed and the
project does not establish the behavior, explain the question in simple
words and ask me before proceeding.



connection:-

## Ticket 0.2 — Connect item renaming

### 1. Goal

Connect the existing frontend rename pop-up to the backend rename endpoint
so the new name is saved and remains after refreshing the page.

### 2. Context

The frontend and backend have been implemented separately.

- `app/web/src/App.tsx` contains the rename pop-up.
- `app/web/src/api.ts` contains frontend API helpers.
- `app/web/src/App.test.tsx` contains frontend tests.
- `app/api/lending/main.py` contains `PATCH /api/items/{item_id}`.
- `app/api/tests/test_items.py` contains backend tests.

Before making changes, verify that the current branch is
`ticket-0-2-rename-integration`. If it is not, stop and tell me.

### 3. Constraints

- Follow the existing project structure and styling.
- Preserve the double-right-click interaction.
- Keep the existing add-item and list-item functionality working.
- Follow the existing name rules, including allowing duplicate names.
- Avoid unrelated changes.
- Do not commit, push, or create a pull request.

### 4. Acceptance criteria

- The button in the rename pop-up says OK.
- If the user changes the name and clicks OK, send the rename request to
  the backend.
- Show the new name in the list only after the backend confirms success.
- On success:
  - Close the rename pop-up.
  - Show "Item renamed successfully" at the top center of the page.
  - Make the success message disappear after 3 seconds.
  - The renamed item must remain changed after refreshing the page.
- If the user does not change the name, clicking OK closes the pop-up
  without sending a request or showing a success message.
- If the backend returns a failure:
  - Keep the rename pop-up open with the entered name.
  - Show a clear failure message and the error code.
  - Allow the user to try again.
- If the backend cannot be reached:
  - Show a pop-up saying "Cannot connect to the server. Please try again."
  - After that pop-up is closed, keep the rename pop-up open with the
    entered name so the user can retry.
  - Show useful error details in the browser's Developer Tools Console.
    The request should also be inspectable in the Network tab.
- Keep the existing Cancel behavior.
- Remove the temporary frontend-only rename behavior when it is no longer
  needed.

### 5. Verification

- Add or update tests for successful and failed requests, unchanged names,
  and persistence after reloading.
- Run the relevant frontend and backend tests.
- Provide simple steps for me to test the connected feature manually.
- Report the files changed, tests run, results, and any limitations.

### 6. Clarification

Do not assume unstated requirements. If a decision is needed and the
project does not establish the behavior, explain the question in simple
words and ask me before proceeding.