export type Item = { id: number; name: string };

export class ApiError extends Error {
  constructor(public status: number) {
    super(`The server answered ${status}`);
  }
}

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) throw new ApiError(response.status);
  return (await response.json()) as T;
}

export async function renameItem(id: number, name: string): Promise<void> {
  const response = await fetch(`/api/items/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new ApiError(response.status);
}

export async function listItems(): Promise<Item[]> {
  return readJson(await fetch("/api/items"));
}

export async function addItem(name: string): Promise<Item> {
  return readJson(
    await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    }),
  );
}
