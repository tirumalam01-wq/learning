import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { App } from "./App";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

/** Stands in for the backend, so these tests need no running server. */
function fakeServer(items: { id: number; name: string }[]) {
  vi.stubGlobal("fetch", async (_url: string, options?: RequestInit) => {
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

test("renaming trims the name, permits duplicates, and resets on reload", async () => {
  fakeServer([{ id: 1, name: "Camera" }, { id: 2, name: "Tripod" }]);
  const view = render(<App />);
  const item = await screen.findByText("Camera");
  fireEvent.contextMenu(item);
  fireEvent.contextMenu(item);
  const field = screen.getByRole("dialog").querySelector("input")!;
  expect(field.value).toBe("Camera");
  fireEvent.change(field, { target: { value: "  Tripod  " } });
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(screen.getAllByText("Tripod")).toHaveLength(2);
  view.unmount();
  render(<App />);
  expect(await screen.findByText("Camera")).toBeTruthy();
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
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(screen.getByRole("alert").textContent).toMatch(/item name/i);
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByText("Camera")).toBeTruthy();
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
