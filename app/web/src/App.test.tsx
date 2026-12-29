import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { App } from "./App";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

/** Stands in for the backend, so these tests need no running server. */
function fakeServer(items: { id: number; name: string }[]) {
  vi.stubGlobal("fetch", async (url: string, options?: RequestInit) => {
    if (options?.method === "PATCH") {
      const item = items.find((entry) => entry.id === Number(url.split("/").pop()));
      if (!item) return new Response(null, { status: 404 });
      item.name = JSON.parse(String(options.body)).name;
      return Response.json({ message: "Item renamed successfully" });
    }
    if (options?.method !== "POST") return Response.json(items);
    const item = { id: items.length + 1, ...JSON.parse(String(options.body)) };
    items.push(item);
    return Response.json(item, { status: 201 });
  });
}

test("an empty list tells the person what to do", async () => {
  fakeServer([]);
  render(<App />);
  expect(await screen.findByText(/there are no items yet/i)).toBeTruthy();
});

test("an added item appears in the list", async () => {
  fakeServer([]);
  render(<App />);
  fireEvent.change(screen.getByLabelText("Item name"), { target: { value: "Projector" } });
  fireEvent.click(screen.getByRole("button", { name: "Add item" }));
  expect(await screen.findByText("Projector")).toBeTruthy();
});

test("a server failure is shown to the person", async () => {
  vi.stubGlobal("fetch", async () => new Response(null, { status: 500 }));
  render(<App />);
  expect((await screen.findByRole("alert")).textContent).toMatch(/could not be loaded/i);
});

test("renaming trims the name, permits duplicates, and persists on reload", async () => {
  fakeServer([{ id: 1, name: "Camera" }, { id: 2, name: "Tripod" }]);
  const view = render(<App />);
  const item = await screen.findByText("Camera");
  fireEvent.contextMenu(item);
  fireEvent.contextMenu(item);
  const field = screen.getByRole("dialog").querySelector("input")!;
  expect(field.value).toBe("Camera");
  fireEvent.change(field, { target: { value: "  Tripod  " } });
  fireEvent.click(screen.getByRole("button", { name: "OK" }));
  await waitFor(() => expect(screen.getAllByText("Tripod")).toHaveLength(2));
  expect(screen.getByRole("status").textContent).toBe("Item renamed successfully");
  view.unmount();
  render(<App />);
  await waitFor(() => expect(screen.getAllByText("Tripod")).toHaveLength(2));
});

test("cancel leaves the item unchanged and blank names are rejected", async () => {
  fakeServer([{ id: 1, name: "Camera" }]);
  render(<App />);
  const item = await screen.findByText("Camera");
  fireEvent.contextMenu(item);
  fireEvent.contextMenu(item);
  const field = screen.getByRole("dialog").querySelector("input")!;
  expect(field.maxLength).toBe(80);
  fireEvent.change(field, { target: { value: "   " } });
  fireEvent.click(screen.getByRole("button", { name: "OK" }));
  expect(screen.getByRole("alert").textContent).toMatch(/item name/i);
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByText("Camera")).toBeTruthy();
});

test("unchanged name closes without a request or success message", async () => {
  fakeServer([{ id: 1, name: "Camera" }]);
  const fetchSpy = vi.spyOn(globalThis, "fetch");
  render(<App />);
  const item = await screen.findByText("Camera");
  fireEvent.contextMenu(item);
  fireEvent.contextMenu(item);
  fireEvent.click(screen.getByRole("button", { name: "OK" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(fetchSpy).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("status")).toBeNull();
});

test("the list changes only after the server confirms the rename", async () => {
  fakeServer([{ id: 1, name: "Camera" }]);
  const originalFetch = globalThis.fetch;
  let respond!: (response: Response) => void;
  vi.stubGlobal("fetch", (url: string, options?: RequestInit) =>
    options?.method === "PATCH"
      ? new Promise<Response>((resolve) => { respond = resolve; })
      : originalFetch(url, options));
  render(<App />);
  const item = await screen.findByText("Camera");
  fireEvent.contextMenu(item);
  fireEvent.contextMenu(item);
  fireEvent.change(screen.getByRole("dialog").querySelector("input")!, { target: { value: "Tripod" } });
  fireEvent.click(screen.getByRole("button", { name: "OK" }));
  expect(screen.getByText("Camera")).toBeTruthy();
  expect(screen.queryByText("Tripod")).toBeNull();
  await act(async () => respond(Response.json({ message: "Item renamed successfully" })));
  expect(screen.getByText("Tripod")).toBeTruthy();
});

test("HTTP failures show the code and allow retry", async () => {
  fakeServer([{ id: 1, name: "Camera" }]);
  const originalFetch = globalThis.fetch;
  let fail = true;
  vi.stubGlobal("fetch", (url: string, options?: RequestInit) =>
    options?.method === "PATCH" && fail
      ? Promise.resolve(new Response(null, { status: 503 }))
      : originalFetch(url, options));
  render(<App />);
  const item = await screen.findByText("Camera");
  fireEvent.contextMenu(item);
  fireEvent.contextMenu(item);
  fireEvent.change(screen.getByRole("dialog").querySelector("input")!, { target: { value: "Tripod" } });
  fireEvent.click(screen.getByRole("button", { name: "OK" }));
  expect((await screen.findByRole("alert")).textContent).toMatch(/503/);
  expect(screen.getByText("Camera")).toBeTruthy();
  expect(screen.getByRole("dialog").querySelector("input")!.value).toBe("Tripod");
  fail = false;
  fireEvent.click(screen.getByRole("button", { name: "OK" }));
  expect(await screen.findByText("Tripod")).toBeTruthy();
});

test("connection failure shows a popup and keeps the entered name", async () => {
  fakeServer([{ id: 1, name: "Camera" }]);
  const originalFetch = globalThis.fetch;
  vi.stubGlobal("fetch", (url: string, options?: RequestInit) =>
    options?.method === "PATCH" ? Promise.reject(new TypeError("Network failed")) : originalFetch(url, options));
  const alert = vi.spyOn(window, "alert").mockImplementation(() => {});
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  render(<App />);
  const item = await screen.findByText("Camera");
  fireEvent.contextMenu(item);
  fireEvent.contextMenu(item);
  fireEvent.change(screen.getByRole("dialog").querySelector("input")!, { target: { value: "Tripod" } });
  fireEvent.click(screen.getByRole("button", { name: "OK" }));
  await waitFor(() => expect(alert).toHaveBeenCalledWith("Cannot connect to the server. Please try again."));
  expect(log).toHaveBeenCalled();
  expect(screen.getByRole("dialog").querySelector("input")!.value).toBe("Tripod");
  expect(screen.getByText("Camera")).toBeTruthy();
});

test("success message disappears after three seconds", async () => {
  fakeServer([{ id: 1, name: "Camera" }]);
  render(<App />);
  const item = await screen.findByText("Camera");
  fireEvent.contextMenu(item);
  fireEvent.contextMenu(item);
  fireEvent.change(screen.getByRole("dialog").querySelector("input")!, { target: { value: "Tripod" } });
  vi.useFakeTimers();
  fireEvent.click(screen.getByRole("button", { name: "OK" }));
  await act(async () => {});
  expect(screen.getByRole("status")).toBeTruthy();
  act(() => vi.advanceTimersByTime(3000));
  expect(screen.queryByRole("status")).toBeNull();
});

test("right-clicks must be on the same item within 500 milliseconds", async () => {
  fakeServer([{ id: 1, name: "Camera" }, { id: 2, name: "Tripod" }]);
  render(<App />);
  const camera = await screen.findByText("Camera");
  const tripod = screen.getByText("Tripod");
  const clock = vi.spyOn(Date, "now");
  clock.mockReturnValue(1000);
  fireEvent.contextMenu(camera);
  clock.mockReturnValue(1501);
  fireEvent.contextMenu(camera);
  fireEvent.contextMenu(tripod);
  expect(screen.queryByRole("dialog")).toBeNull();
  clock.mockReturnValue(2001);
  fireEvent.contextMenu(tripod);
  expect(screen.getByRole("dialog")).toBeTruthy();
  clock.mockRestore();
});
