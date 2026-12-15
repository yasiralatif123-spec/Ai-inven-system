const {
  DEFAULT_TIMEZONE,
  MAX_RANGE_DAYS,
  DateRangeError,
  resolveTimeZone,
  formatYmd,
  parseYmd,
  addCalendarDays,
  diffCalendarDays,
  listLocalDates,
  startOfLocalDayUtc,
  resolveSaleSummaryRange,
} = require("../src/utils/date-range");

const NOW = new Date("2026-12-03T10:00:00.000Z");

function daySpan(timezone, date) {
  const range = resolveSaleSummaryRange({
    range: "custom",
    startDate: date,
    endDate: date,
    timezone,
    now: NOW,
  });
  return {
    start: range.startUtc.toISOString(),
    end: range.endUtcExclusive.toISOString(),
    hours: (range.endUtcExclusive.getTime() - range.startUtc.getTime()) / 3600000,
  };
}

describe("sale summary date range utility", () => {
  test("defaults to today and resolves the business-local date", () => {
    const range = resolveSaleSummaryRange({ now: NOW });
    expect(range).toMatchObject({
      range: "today",
      startDate: "2026-12-03",
      endDate: "2026-12-03",
      timezone: DEFAULT_TIMEZONE,
      dates: ["2026-12-03"],
    });
    expect(daySpan(DEFAULT_TIMEZONE, "2026-12-03")).toEqual({
      start: "2026-12-02T19:00:00.000Z",
      end: "2026-12-03T19:00:00.000Z",
      hours: 24,
    });
  });

  test("uses a 24-hour PKT window for a normal day", () => {
    expect(daySpan("Asia/Karachi", "2026-07-01")).toEqual({
      start: "2026-06-30T19:00:00.000Z",
      end: "2026-07-01T19:00:00.000Z",
      hours: 24,
    });
  });

  test("recognizes local dates from instants close to the PKT day boundary", () => {
    const range = resolveSaleSummaryRange({ now: new Date("2026-06-30T19:30:00.000Z") });
    expect(range.startDate).toBe("2026-07-01");
    expect(range.startUtc.toISOString()).toBe("2026-06-30T19:00:00.000Z");

    const before = resolveSaleSummaryRange({ now: new Date("2026-06-30T18:59:59.000Z") });
    expect(before.startDate).toBe("2026-06-30");
  });

  test("yesterday is the previous local calendar day", () => {
    const range = resolveSaleSummaryRange({ range: "yesterday", now: NOW });
    expect(range.startDate).toBe("2026-12-02");
    expect(range.endDate).toBe("2026-12-02");
    expect(range.dates).toEqual(["2026-12-02"]);
  });

  test("last7 includes today and the previous six local days", () => {
    const range = resolveSaleSummaryRange({ range: "last7", now: NOW });
    expect(range.startDate).toBe("2026-11-27");
    expect(range.endDate).toBe("2026-12-03");
    expect(range.dates).toHaveLength(7);
    expect(range.dates[0]).toBe("2026-11-27");
    expect(range.dates[6]).toBe("2026-12-03");
  });

  test("last7 spans month and year boundaries", () => {
    const range = resolveSaleSummaryRange({
      range: "last7",
      now: new Date("2027-01-02T10:00:00.000Z"),
      timezone: "Asia/Karachi",
    });
    expect(range.dates).toEqual([
      "2026-12-27",
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
      "2027-01-02",
    ]);
  });

  test("thisMonth starts on the first local day and ends today", () => {
    const range = resolveSaleSummaryRange({ range: "thisMonth", now: NOW });
    expect(range.startDate).toBe("2026-12-01");
    expect(range.endDate).toBe("2026-12-03");
    expect(range.dates).toEqual(["2026-12-01", "2026-12-02", "2026-12-03"]);
  });

  test("thisMonth returns a single day on the first of the month", () => {
    const range = resolveSaleSummaryRange({
      range: "thisMonth",
      now: new Date("2026-12-01T02:00:00.000Z"),
    });
    expect(range.dates).toEqual(["2026-12-01"]);
  });

  test("custom ranges are inclusive with an exclusive internal end", () => {
    const range = resolveSaleSummaryRange({
      range: "custom",
      startDate: "2026-12-01",
      endDate: "2026-12-02",
      now: NOW,
    });
    expect(range.startDate).toBe("2026-12-01");
    expect(range.endDate).toBe("2026-12-02");
    expect(range.startUtc.toISOString()).toBe("2026-11-30T19:00:00.000Z");
    expect(range.endUtcExclusive.toISOString()).toBe("2026-12-02T19:00:00.000Z");
    expect(range.dates).toEqual(["2026-12-01", "2026-12-02"]);
  });

  test("a custom one-day range is valid", () => {
    const range = resolveSaleSummaryRange({
      range: "custom",
      startDate: "2026-12-02",
      endDate: "2026-12-02",
      now: NOW,
    });
    expect(range.dates).toEqual(["2026-12-02"]);
  });

  test("accepts exactly 366 calendar days", () => {
    const range = resolveSaleSummaryRange({
      range: "custom",
      startDate: "2025-01-01",
      endDate: "2026-01-01",
      now: NOW,
    });
    expect(range.dates).toHaveLength(MAX_RANGE_DAYS);
  });

  test("rejects more than 366 calendar days", () => {
    expect(() =>
      resolveSaleSummaryRange({
        range: "custom",
        startDate: "2025-01-01",
        endDate: "2026-01-02",
        now: NOW,
      })
    ).toThrow(DateRangeError);
  });

  test("rejects an end date before the start date", () => {
    expect(() =>
      resolveSaleSummaryRange({
        range: "custom",
        startDate: "2026-12-03",
        endDate: "2026-12-02",
        now: NOW,
      })
    ).toThrow(/endDate must be on or after startDate/);
  });

  test("requires both dates for a custom range", () => {
    expect(() =>
      resolveSaleSummaryRange({ range: "custom", startDate: "2026-12-01", now: NOW })
    ).toThrow(/required/);
    expect(() =>
      resolveSaleSummaryRange({ range: "custom", endDate: "2026-12-01", now: NOW })
    ).toThrow(/required/);
  });

  test("rejects invalid date formats and impossible calendar dates", () => {
    expect(() => parseYmd("12-01-2026", "startDate")).toThrow(DateRangeError);
    expect(() => parseYmd("2026-2-01", "startDate")).toThrow(DateRangeError);
    expect(() => parseYmd("2026-02-30", "startDate")).toThrow(/real calendar date/);
    expect(() =>
      resolveSaleSummaryRange({
        range: "custom",
        startDate: "2026-02-30",
        endDate: "2026-03-01",
        now: NOW,
      })
    ).toThrow(DateRangeError);
  });

  test("rejects unknown ranges and repeated query values", () => {
    expect(() => resolveSaleSummaryRange({ range: "last30", now: NOW })).toThrow(
      DateRangeError
    );
    expect(() =>
      resolveSaleSummaryRange({ range: ["today", "last7"], now: NOW })
    ).toThrow(DateRangeError);
    expect(() =>
      resolveSaleSummaryRange({
        range: "custom",
        startDate: ["2026-12-01", "2026-12-02"],
        endDate: "2026-12-02",
        now: NOW,
      })
    ).toThrow(DateRangeError);
  });

  test("rejects date parameters supplied with a non-custom range", () => {
    expect(() =>
      resolveSaleSummaryRange({
        range: "today",
        startDate: "2026-12-01",
        endDate: "2026-12-02",
        now: NOW,
      })
    ).toThrow(/only allowed when range=custom/);
  });

  test("falls back to the default timezone for empty or invalid values", () => {
    expect(resolveTimeZone(undefined)).toBe(DEFAULT_TIMEZONE);
    expect(resolveTimeZone("   ")).toBe(DEFAULT_TIMEZONE);
    expect(resolveTimeZone("Not/AZone")).toBe(DEFAULT_TIMEZONE);
    const range = resolveSaleSummaryRange({
      range: "custom",
      startDate: "2026-12-02",
      endDate: "2026-12-02",
      timezone: "Not/AZone",
      now: NOW,
    });
    expect(range.timezone).toBe(DEFAULT_TIMEZONE);
  });

  test("honors a valid non-PKT timezone", () => {
    const range = resolveSaleSummaryRange({
      range: "custom",
      startDate: "2026-12-02",
      endDate: "2026-12-02",
      timezone: "America/New_York",
      now: NOW,
    });
    expect(range.timezone).toBe("America/New_York");
    expect(range.startUtc.toISOString()).toBe("2026-12-02T05:00:00.000Z");
  });

  test("handles a 23-hour New York spring-forward local day", () => {
    expect(daySpan("America/New_York", "2026-03-08")).toEqual({
      start: "2026-03-08T05:00:00.000Z",
      end: "2026-03-09T04:00:00.000Z",
      hours: 23,
    });
  });

  test("handles a 25-hour New York fall-back local day", () => {
    expect(daySpan("America/New_York", "2026-11-01")).toEqual({
      start: "2026-11-01T04:00:00.000Z",
      end: "2026-11-02T05:00:00.000Z",
      hours: 25,
    });
  });

  test("handles the Santiago midnight gap (no local 00:00 exists)", () => {
    const span = daySpan("America/Santiago", "2026-09-06");
    expect(span).toEqual({
      start: "2026-09-06T04:00:00.000Z",
      end: "2026-09-07T03:00:00.000Z",
      hours: 23,
    });
    // The first instant of the local day is 01:00, not a nonexistent 00:00.
    expect(startOfLocalDayUtc({ year: 2026, month: 9, day: 6 }, "America/Santiago").toISOString()).toBe(
      "2026-09-06T04:00:00.000Z"
    );
  });

  test("handles half-hour and 45-minute offset DST zones", () => {
    expect(daySpan("Australia/Lord_Howe", "2026-10-04").hours).toBe(23.5);
    expect(daySpan("Australia/Lord_Howe", "2026-04-05").hours).toBe(24.5);
    expect(daySpan("Pacific/Chatham", "2026-09-27").hours).toBe(23);
    expect(daySpan("Pacific/Chatham", "2026-04-05").hours).toBe(25);
  });

  test("calendar helpers and zero-filled date lists are chronologically correct", () => {
    expect(formatYmd({ year: 2026, month: 1, day: 2 })).toBe("2026-01-02");
    expect(addCalendarDays({ year: 2026, month: 12, day: 31 }, 1)).toEqual({
      year: 2027,
      month: 1,
      day: 1,
    });
    expect(diffCalendarDays({ year: 2026, month: 12, day: 31 }, { year: 2027, month: 1, day: 2 })).toBe(2);
    expect(
      listLocalDates({ year: 2026, month: 12, day: 30 }, { year: 2027, month: 1, day: 1 })
    ).toEqual(["2026-12-30", "2026-12-31", "2027-01-01"]);
  });
});
