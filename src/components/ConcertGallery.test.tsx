import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ConcertGallery } from "./ConcertGallery";
import { PerformancePhones } from "./PerformancePhones";
import { concertAlbums, concertHeroSlides } from "@/data/concertAlbums";

afterEach(cleanup);

describe("Sing With Loud concert gallery", () => {
  it("displays one compact album and loads the selected full-size photo only when opened", () => {
    const { container } = render(<ConcertGallery />);
    expect(screen.getByText("29 photos")).toBeInTheDocument();
    expect(container.querySelectorAll(".concert-album-mosaic img")).toHaveLength(3);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Explore gallery: Sing With Loud 2.0" }));
    const dialog = screen.getByRole("dialog", { name: "Sing With Loud 2.0" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("1 / 29")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(screen.getByText("2 / 29")).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "ArrowLeft" });
    expect(screen.getByText("1 / 29")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /View photo 29:/ }));
    expect(screen.getByText("29 / 29")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(screen.getByText("1 / 29")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
  it("preserves 13 EBA photos, unique gallery IDs and five choir slideshow entries", () => {
    const ids = concertAlbums[0].photos.map(photo => photo.id);
    expect(new Set(ids).size).toBe(29);
    for (const id of ["arrival", "audience", "choir-wide", "choral-voices", "closing-bow", "confetti", "duet", "ensemble", "event-installation", "red-stage", "shared-moments", "solo", "stage-finale"]) expect(ids).toContain(id);
    expect(concertHeroSlides).toHaveLength(5);
    expect(concertHeroSlides.every(slide => slide.wide)).toBe(true);
  });
  it("retains four videos in phone frames, with native controls and muted looping playback", () => {
    const clips = [1, 2, 3, 4].map(index => ({title: `Performance ${index}`, subtitle: "Live", video: `/videos/${index}.mp4`}));
    const { container } = render(<PerformancePhones performances={clips} />);
    expect(container.querySelectorAll(".performance-phone-frame")).toHaveLength(4);
    for (const video of container.querySelectorAll("video")) {
      expect(video.preload).toBe("none"); expect(video.muted).toBe(true); expect(video.loop).toBe(true); expect(video.playsInline).toBe(true);
    }
    expect(container.querySelectorAll("video[controls]")).toHaveLength(1);
    expect(container.querySelectorAll(".performance-phone-card:not([hidden])")).toHaveLength(4);
    expect(container.querySelector(".is-featured video")?.getAttribute("aria-label")).toBe("Performance 1");
    const featured = container.querySelector<HTMLVideoElement>(".is-featured video")!;
    fireEvent.click(screen.getByRole("button", {name: "Turn on sound"}));
    expect(featured.muted).toBe(false);
    expect(screen.getByRole("button", {name: "Mute sound"})).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Feature Performance 2" }));
    expect(featured.muted).toBe(true);
    expect(screen.getByRole("button", {name: "Turn on sound"})).toBeInTheDocument();
    expect(container.querySelector<HTMLVideoElement>(".is-featured video")?.muted).toBe(true);
    expect(container.querySelector(".is-featured video")?.getAttribute("aria-label")).toBe("Performance 2");
    fireEvent.click(screen.getByRole("button", { name: "Next performance" }));
    fireEvent.click(screen.getByRole("button", { name: "Next performance" }));
    expect(screen.getByText("4 / 4")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next performance" }));
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
  });
  it("adapts to additional clips without shrinking the featured phone", () => {
    const clips = Array.from({length: 6}, (_, index) => ({title: `Clip ${index + 1}`, subtitle: "Live", video: `/videos/clip-${index + 1}.mp4`}));
    const {container, rerender} = render(<PerformancePhones performances={clips} />);
    expect(container.querySelectorAll("video")).toHaveLength(6);
    fireEvent.click(screen.getByRole("button", {name: "Previous performance"}));
    expect(screen.getByText("6 / 6")).toBeInTheDocument();
    expect(container.querySelectorAll(".performance-phone-card:not([hidden])")).toHaveLength(5);
    expect(container.querySelectorAll("video[controls]")).toHaveLength(1);
    rerender(<PerformancePhones performances={clips.slice(0, 1)} />);
    expect(container.querySelectorAll(".performance-phone-card:not([hidden])")).toHaveLength(1);
    expect(screen.queryByRole("button", {name: "Next performance"})).not.toBeInTheDocument();
  });
});
