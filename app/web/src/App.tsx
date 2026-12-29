import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { addItem, ApiError, listItems, renameItem, type Item } from "./api";
import "./rename.css";

export function App() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [renaming, setRenaming] = useState<Item | null>(null);
  const [renameName, setRenameName] = useState("");
  const [renameError, setRenameError] = useState("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const lastRightClick = useRef<{ id: number; time: number } | null>(null);
  const successTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    return () => { if (successTimer.current) clearTimeout(successTimer.current); };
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

  function rightClick(event: MouseEvent, item: Item) {
    event.preventDefault();
    const now = Date.now();
    if (lastRightClick.current?.id === item.id && now - lastRightClick.current.time <= 500) {
      lastRightClick.current = null;
      setRenameName(item.name);
      setRenameError("");
      setRenaming(item);
    } else {
      lastRightClick.current = { id: item.id, time: now };
    }
  }

  async function saveRename(event: FormEvent) {
    event.preventDefault();
    const trimmedName = renameName.trim();
    if (!trimmedName || trimmedName.length > 80) {
      setRenameError("Enter an item name of up to 80 characters.");
      return;
    }
    if (!renaming) return;
    if (trimmedName === renaming.name) {
      setRenaming(null);
      return;
    }
    setSaving(true);
    setRenameError("");
    try {
      await renameItem(renaming.id, trimmedName);
    } catch (cause) {
      if (cause instanceof ApiError) {
        setRenameError(`The item could not be renamed. Error code: ${cause.status}.`);
      } else {
        console.error("Could not rename item: request failed", cause);
        window.alert("Cannot connect to the server. Please try again.");
      }
      setSaving(false);
      return;
    }
    setItems((current) => current?.map((item) =>
      item.id === renaming.id ? { ...item, name: trimmedName } : item,
    ) ?? null);
    setRenaming(null);
    setSaving(false);
    setSuccess(true);
    if (successTimer.current) clearTimeout(successTimer.current);
    successTimer.current = setTimeout(() => setSuccess(false), 3000);
  }

  return (
    <main>
      {success && <p className="rename-success" role="status">Item renamed successfully</p>}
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
      <h2>Items</h2>
      {items === null && !error && <p>Loading items.</p>}
      {items?.length === 0 && <p>There are no items yet. Add the first one.</p>}
      <ul>
        {items?.map((item) => (
          <li key={item.id} onContextMenu={(event) => rightClick(event, item)}>{item.name}</li>
        ))}
      </ul>
      {renaming && (
        <div className="rename-overlay">
          <div className="rename-dialog" role="dialog" aria-modal="true" aria-labelledby="rename-title">
            <h2 id="rename-title">Rename item</h2>
            <form onSubmit={saveRename}>
              <label htmlFor="rename-name">Item name</label>
              <input id="rename-name" value={renameName} maxLength={80} autoFocus disabled={saving}
                onChange={(event) => setRenameName(event.target.value)} />
              <button type="submit" disabled={saving}>OK</button>
              <button type="button" disabled={saving} onClick={() => setRenaming(null)}>Cancel</button>
            </form>
            {renameError && <p role="alert">{renameError}</p>}
          </div>
        </div>
      )}
    </main>
  );
}
