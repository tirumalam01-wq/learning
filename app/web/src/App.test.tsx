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
  expect(await screen.findByRole("heading", { name: "Items (0)" })).toBeTruthy();
  expect(await screen.findByText(/there are no items yet/i)).toBeTruthy();
});

test("the heading shows the count for a loaded list", async () => {
  fakeServer([
    { id: 1, name: "Desk" },
    { id: 2, name: "Chair" },
    { id: 3, name: "Lamp" },
  ]);
  render(<App />);
  expect(await screen.findByRole("heading", { name: "Items (3)" })).toBeTruthy();
});

test("the heading has no count while the list is loading", () => {
  vi.stubGlobal("fetch", () => new Promise<Response>(() => {}));
  render(<App />);
  expect(screen.getByRole("heading", { name: "Items" })).toBeTruthy();
});

test("an added item appears in the list", async () => {
  fakeServer([]);
  render(<App />);
  fireEvent.change(screen.getByLabelText("Item name"), { target: { value: "Projector" } });
  fireEvent.click(screen.getByRole("button", { name: "Add item" }));
  expect(await screen.findByText("Projector")).toBeTruthy();
  expect(await screen.findByRole("heading", { name: "Items (1)" })).toBeTruthy();
});

test("a server failure is shown to the person", async () => {
  vi.stubGlobal("fetch", async () => new Response(null, { status: 500 }));
  render(<App />);
  expect((await screen.findByRole("alert")).textContent).toMatch(/could not be loaded/i);
  expect(screen.getByRole("heading", { name: "Items" })).toBeTruthy();
});

test("an add failure does not change the displayed count", async () => {
  vi.stubGlobal("fetch", async (_url: string, options?: RequestInit) => {
    if (options?.method === "POST") return new Response(null, { status: 500 });
    return Response.json([{ id: 1, name: "Desk" }]);
  });
  render(<App />);
  expect(await screen.findByRole("heading", { name: "Items (1)" })).toBeTruthy();

  fireEvent.change(screen.getByLabelText("Item name"), { target: { value: "Projector" } });
  fireEvent.click(screen.getByRole("button", { name: "Add item" }));

  expect((await screen.findByRole("alert")).textContent).toMatch(/could not be added/i);
  expect(screen.getByRole("heading", { name: "Items (1)" })).toBeTruthy();
});

test("a failed refresh after adding keeps the last displayed count", async () => {
  let listRequests = 0;
  vi.stubGlobal("fetch", async (_url: string, options?: RequestInit) => {
    if (options?.method === "POST") {
      return Response.json({ id: 2, name: "Projector" }, { status: 201 });
    }
    listRequests += 1;
    if (listRequests > 1) return new Response(null, { status: 500 });
    return Response.json([{ id: 1, name: "Desk" }]);
  });
  render(<App />);
  expect(await screen.findByRole("heading", { name: "Items (1)" })).toBeTruthy();

  fireEvent.change(screen.getByLabelText("Item name"), { target: { value: "Projector" } });
  fireEvent.click(screen.getByRole("button", { name: "Add item" }));

  expect((await screen.findByRole("alert")).textContent).toMatch(/could not be loaded/i);
  expect(screen.getByRole("heading", { name: "Items (1)" })).toBeTruthy();
  expect(screen.getByText("Desk")).toBeTruthy();
  expect(screen.queryByText("Projector")).toBeNull();
});
