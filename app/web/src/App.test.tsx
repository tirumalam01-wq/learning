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
