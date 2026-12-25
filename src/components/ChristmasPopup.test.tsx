import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ChristmasPopup from "./ChristmasPopup";

const title = "Merry Christmas from Talentville Africa";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-25T11:00:00Z"));
  localStorage.clear();
  // jsdom does not implement native modal dialog methods.
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute("open", ""); };
  HTMLDialogElement.prototype.close = function () { this.removeAttribute("open"); };
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function openGreeting() {
  fireEvent.load(screen.getByAltText(/Merry Christmas/));
  act(() => { vi.advanceTimersByTime(1200); });
}

describe("ChristmasPopup", () => {
  it("waits until the image and delay are ready, then opens and remembers dismissal", () => {
    const { unmount } = render(<ChristmasPopup />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    openGreeting();
    expect(screen.getByRole("dialog", { name: title })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close Christmas greeting" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    unmount();
    render(<ChristmasPopup />);
    expect(screen.queryByAltText(/Merry Christmas/)).not.toBeInTheDocument();
  });

  it("does not open if the image fails to load", () => {
    render(<ChristmasPopup />);
    fireEvent.error(screen.getByAltText(/Merry Christmas/));
    act(() => { vi.advanceTimersByTime(1200); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not load outside Christmas Day and Boxing Day in Lagos", () => {
    vi.setSystemTime(new Date("2026-12-26T23:00:00Z"));
    render(<ChristmasPopup />);
    expect(screen.queryByAltText(/Merry Christmas/)).not.toBeInTheDocument();
  });

  it("closes automatically at expiry", () => {
    vi.setSystemTime(new Date("2026-12-26T22:59:57Z"));
    render(<ChristmasPopup />);
    openGreeting();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(1800); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
