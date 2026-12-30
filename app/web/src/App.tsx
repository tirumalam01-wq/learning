import { useEffect, useState, type FormEvent } from "react";
import { addItem, listItems, type Item } from "./api";

export function App() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  async function refresh() {
    try {
      setItems(await listItems());
      setError("");
    } catch {
      setError("The items could not be loaded. Check that the API is running.");
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    try {
      await addItem(name);
    } catch {
      setError("The item could not be added. Check the name and try again.");
      return;
    }
    setName("");
    await refresh();
  }

  return (
    <main>
      <h1>Lending desk</h1>
      <form onSubmit={submit}>
        <label htmlFor="name">Item name</label>
        <input
          id="name"
          value={name}
          maxLength={80}
          required
          onChange={(event) => setName(event.target.value)}
        />
        <button type="submit">Add item</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <h2>Items{items !== null && ` (${items.length})`}</h2>
      {items === null && !error && <p>Loading items.</p>}
      {items?.length === 0 && <p>There are no items yet. Add the first one.</p>}
      <ul>
        {items?.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </main>
  );
}
