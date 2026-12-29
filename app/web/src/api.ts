export type Item = { id: number; name: string };

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) throw new Error(`The server answered ${response.status}`);
  return (await response.json()) as T;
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
