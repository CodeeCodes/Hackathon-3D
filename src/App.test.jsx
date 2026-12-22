import React from "react";
import { MemoryRouter } from "react-router";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { RATINGS, TALKS, findTalks, share } from "./helpers";

const ELON = "elon_musk_the_future_we_re_building_and_boring";
const show = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn().mockResolvedValue();
});
afterEach(cleanup);

test("the ratings line up with their names", () => {
  const talk = TALKS.find(({ id }) => id === ELON);
  const votes = ["Funny", "Informative", "OK", "Inspiring", "Fascinating"].map(
    (name) => talk.votes[RATINGS.indexOf(name)]
  );
  expect(votes).toEqual([131, 446, 41, 1288, 1296]);
});

test("talks match the topics, with the best match for the mood first", () => {
  const talks = findTalks(["music"], "Funny");
  expect(talks.length).toBeGreaterThan(10);
  expect(talks.every(({ topics }) => topics.includes("music"))).toBe(true);
  expect(share(talks[0], "Funny")).toBeGreaterThan(share(talks.at(-1), "Funny"));
  expect(findTalks([], "")).toHaveLength(TALKS.length);
});

test("the chosen topics and mood are kept after a reload", () => {
  show("/");
  fireEvent.click(screen.getByText("music"));
  fireEvent.click(screen.getByText("funny"));
  cleanup();
  show("/");
  expect(screen.getByText("music").getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByText(/most funny first/)).toBeTruthy();
});

test("a talk can be saved and commented on", () => {
  show(`/talks/${ELON}`);
  expect(screen.getByText("Elon who???")).toBeTruthy();
  fireEvent.click(screen.getByText("Save"));
  const box = screen.getByLabelText("Your comment");
  fireEvent.change(box, { target: { value: "Tunnels!" } });
  fireEvent.submit(box.form);
  cleanup();
  show(`/talks/${ELON}`);
  fireEvent.click(screen.getByText("Delete"));
  expect(screen.queryByText("Tunnels!")).toBeNull();
  fireEvent.click(screen.getByText("Saved (1)"));
  expect(screen.getByText(/and boring/)).toBeTruthy();
});
