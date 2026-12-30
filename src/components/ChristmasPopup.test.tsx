import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ChristmasPopup from "./ChristmasPopup";

const title = "Merry Christmas from Talentville Africa";
const key = "talentville-christmas-greeting-appearances-2026-v2";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-30T11:00:00Z"));
  sessionStorage.clear();
  localStorage.clear();
  vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute("open", ""); };
  HTMLDialogElement.prototype.close = function () { this.removeAttribute("open"); };
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function advance(ms: number) { act(() => { vi.advanceTimersByTime(ms); }); }
function loadImage() { fireEvent.load(screen.getByAltText(/Merry Christmas/)); }
function visible() { return screen.queryByRole("dialog", { name: title }); }
function dismiss() { fireEvent.click(screen.getByRole("button", { name: "Close Christmas greeting" })); }
function count() { return JSON.parse(sessionStorage.getItem(key) ?? "{}").shown; }

describe("ChristmasPopup", () => {
  it("shows four times per session with EBA's exact waits from dismissal", () => {
    render(<ChristmasPopup />);
    loadImage();
    advance(1799);
    expect(visible()).not.toBeInTheDocument();
    advance(1);
    expect(visible()).toBeInTheDocument();
    expect(count()).toBe(1);
    advance(20_000);
    for (const [index, delay] of [45_000, 120_000, 300_000].entries()) {
      dismiss();
      advance(delay - 1);
      expect(visible()).not.toBeInTheDocument();
      advance(1);
      expect(visible()).toBeInTheDocument();
      expect(count()).toBe(index + 2);
    }
    dismiss();
    advance(600_000);
    expect(visible()).not.toBeInTheDocument();
    expect(count()).toBe(4);
  });

  it("keeps the dismissal deadline after reload", () => {
    const { unmount } = render(<ChristmasPopup />);
    loadImage(); advance(1800); dismiss();
    advance(10_000);
    unmount();
    render(<ChristmasPopup />);
    loadImage(); advance(34_999);
    expect(visible()).not.toBeInTheDocument();
    advance(1);
    expect(visible()).toBeInTheDocument();
    expect(count()).toBe(2);
  });

  it("counts an appearance before reload even if not dismissed", () => {
    const { unmount } = render(<ChristmasPopup />);
    loadImage(); advance(1800);
    expect(count()).toBe(1);
    unmount();
    render(<ChristmasPopup />);
    loadImage(); advance(44_999);
    expect(visible()).not.toBeInTheDocument();
    advance(1);
    expect(visible()).toBeInTheDocument();
    expect(count()).toBe(2);
  });

  it("does not show after four appearances even after reloading", () => {
    sessionStorage.setItem(key, JSON.stringify({ shown: 4, nextAt: 0 }));
    render(<ChristmasPopup />);
    advance(1_000_000);
    expect(visible()).not.toBeInTheDocument();
    expect(screen.queryByAltText(/Merry Christmas/)).not.toBeInTheDocument();
  });

  it("starts the new schedule even if the original greeting was dismissed", () => {
    localStorage.setItem("talentville-christmas-2026-new-year-extension-dismissed", "true");
    render(<ChristmasPopup />);
    loadImage(); advance(1800);
    expect(visible()).toBeInTheDocument();
  });

  it("does not open if the image fails", () => {
    render(<ChristmasPopup />);
    fireEvent.error(screen.getByAltText(/Merry Christmas/));
    advance(1800);
    expect(visible()).not.toBeInTheDocument();
  });

  it("does not open before the image loads", () => {
    render(<ChristmasPopup />);
    advance(1800);
    expect(visible()).not.toBeInTheDocument();
    loadImage(); advance(0);
    expect(visible()).toBeInTheDocument();
  });

  it("does not load after December 31 in Lagos", () => {
    vi.setSystemTime(new Date("2026-12-31T23:00:00Z"));
    render(<ChristmasPopup />);
    expect(screen.queryByAltText(/Merry Christmas/)).not.toBeInTheDocument();
  });

  it("does not open a delayed image once the greeting has expired", () => {
    vi.setSystemTime(new Date("2026-12-31T22:59:57Z"));
    render(<ChristmasPopup />);
    advance(1800);
    vi.setSystemTime(new Date("2026-12-31T23:00:00Z"));
    loadImage(); advance(0);
    expect(visible()).not.toBeInTheDocument();
  });

  it("closes automatically at expiry", () => {
    vi.setSystemTime(new Date("2026-12-31T22:59:57Z"));
    render(<ChristmasPopup />);
    loadImage(); advance(1800);
    expect(visible()).toBeInTheDocument();
    advance(1200);
    expect(visible()).not.toBeInTheDocument();
  });

  it("does not open in a hidden tab; rechecks on resume", () => {
    vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    render(<ChristmasPopup />);
    loadImage(); advance(1800);
    expect(visible()).not.toBeInTheDocument();
    vi.spyOn(document, "hidden", "get").mockReturnValue(false);
    fireEvent(document, new Event("visibilitychange"));
    expect(visible()).toBeInTheDocument();
  });
});
