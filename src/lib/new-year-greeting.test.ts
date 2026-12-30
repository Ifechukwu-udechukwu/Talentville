import { describe, expect, it } from "vitest";
import { NEW_YEAR_START as start, NEW_YEAR_END as end, INITIAL_DELAY, isNewYear, nextChange, canShow, defer, readSession, record } from "./new-year-greeting";
describe("Talentville New Year schedule", () => {
  it("starts at midnight after Dec 31 and includes all of January 10 in WAT", () => {
    expect(start).toBe(Date.parse("2027-01-01T00:00:00+01:00"));
    expect(end).toBe(Date.parse("2027-01-11T00:00:00+01:00"));
    expect(isNewYear(start - 1)).toBe(false);
    expect(isNewYear(start)).toBe(true);
    expect(isNewYear(Date.parse("2027-01-10T12:00:00+01:00"))).toBe(true);
    expect(isNewYear(end-1)).toBe(true);
    expect(isNewYear(end)).toBe(false);
    expect(nextChange(start-1)).toBe(start);
    expect(nextChange(start)).toBe(end);
    expect(nextChange(end)).toBe(null);
  });
  it("allows exactly four appearances with the existing cadence and persists reload state", () => {
    let now = start, s = readSession(null, now);
    expect(canShow(s, now)).toBe(false);
    now += INITIAL_DELAY;
    for (const [i, wait] of [45000,120000,300000,0].entries()) {
      expect(canShow(s, now)).toBe(true);
      s = record(s,now);
      expect(s.shown).toBe(i+1);
      s = readSession(JSON.stringify(s),now);
      expect(canShow(s,now)).toBe(false);
      now += 20000;
      s = defer(s, now);
      if(wait) {
        expect(canShow(s,now+wait-1)).toBe(false);
        now += wait;
      }
    }
    expect(canShow(s,now+600000)).toBe(false);
  });
  it("blocks overdue repeats and invalid storage", () => {
    const s = {shown:0,nextAt:start-1};
    expect(record(s, start-1)).toBe(s);
    expect(canShow(s,end)).toBe(false);
    expect(readSession('{"shown":5,"nextAt":0}',start).shown).toBe(0);
  });
});
