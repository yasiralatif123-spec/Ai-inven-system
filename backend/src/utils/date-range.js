const DEFAULT_TIMEZONE = "Asia/Karachi";
const MAX_RANGE_DAYS = 366;
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const ALLOWED_RANGES = ["today", "yesterday", "last7", "thisMonth", "custom"];

class DateRangeError extends Error {
  constructor(message) {
    super(message);
    this.name = "DateRangeError";
    this.statusCode = 400;
  }
}

/** Validates an IANA timezone with Intl and falls back for empty/invalid values. */
function resolveTimeZone(value) {
  if (typeof value !== "string" || !value.trim()) return DEFAULT_TIMEZONE;
  const candidate = value.trim();
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: candidate });
    return candidate;
  } catch {
    return DEFAULT_TIMEZONE;
  }
}

// One formatter per call keeps Intl construction out of the binary search.
function makeZonedParts(timeZone) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  return function parts(date) {
    const fields = {};
    for (const part of formatter.formatToParts(date)) {
      if (part.type !== "literal") fields[part.type] = part.value;
    }
    return {
      year: Number(fields.year),
      month: Number(fields.month),
      day: Number(fields.day),
      hour: Number(fields.hour),
      minute: Number(fields.minute),
      second: Number(fields.second),
    };
  };
}

function formatYmd(ymd) {
  return [
    String(ymd.year).padStart(4, "0"),
    String(ymd.month).padStart(2, "0"),
    String(ymd.day).padStart(2, "0"),
  ].join("-");
}

function parseYmd(value, fieldName) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new DateRangeError(`${fieldName} must be a valid date in YYYY-MM-DD format`);
  }
  const [year, month, day] = value.split("-").map(Number);
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    throw new DateRangeError(`${fieldName} must be a real calendar date`);
  }
  return { year, month, day };
}

function addCalendarDays(ymd, delta) {
  const shifted = new Date(Date.UTC(ymd.year, ymd.month - 1, ymd.day + delta));
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
  };
}

function diffCalendarDays(start, end) {
  const from = Date.UTC(start.year, start.month - 1, start.day);
  const to = Date.UTC(end.year, end.month - 1, end.day);
  return Math.round((to - from) / MS_PER_DAY);
}

function listLocalDates(start, end) {
  const dates = [];
  const total = diffCalendarDays(start, end);
  for (let offset = 0; offset <= total; offset += 1) {
    dates.push(formatYmd(addCalendarDays(start, offset)));
  }
  return dates;
}

/**
 * First UTC instant whose zoned calendar date is the requested local date.
 *
 * A single offset guess fails when a DST transition happens at local midnight
 * (for example America/Santiago on 2026-09-06, where local midnight does not
 * exist). Zoned calendar date is monotonic in UTC, so a binary search is both
 * simple and correct for 23-, 24-, 25-hour and midnight-gap days.
 */
function startOfLocalDayUtc(ymd, timeZone) {
  const parts = makeZonedParts(timeZone);
  const targetOrdinal = Date.UTC(ymd.year, ymd.month - 1, ymd.day);
  const zonedOrdinal = (ms) => {
    const local = parts(new Date(ms));
    return Date.UTC(local.year, local.month - 1, local.day);
  };

  // Offsets are bounded by roughly +/-14 hours, so +/-3 days is a safe bracket.
  let low = targetOrdinal - 3 * MS_PER_DAY;
  let high = targetOrdinal + 3 * MS_PER_DAY;
  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    if (zonedOrdinal(mid) >= targetOrdinal) high = mid;
    else low = mid + 1;
  }
  return new Date(low);
}

function resolveSaleSummaryRange({
  range,
  startDate,
  endDate,
  timezone,
  now = new Date(),
} = {}) {
  const resolvedRange =
    range === undefined || range === null || range === "" ? "today" : range;
  if (typeof resolvedRange !== "string" || !ALLOWED_RANGES.includes(resolvedRange)) {
    throw new DateRangeError(
      "range must be one of: today, yesterday, last7, thisMonth, custom"
    );
  }

  const hasStart = startDate !== undefined && startDate !== null && startDate !== "";
  const hasEnd = endDate !== undefined && endDate !== null && endDate !== "";
  if (resolvedRange !== "custom" && (hasStart || hasEnd)) {
    throw new DateRangeError("startDate and endDate are only allowed when range=custom");
  }

  const resolvedTimezone = resolveTimeZone(timezone);
  const instant = now instanceof Date ? now : new Date(now);
  if (Number.isNaN(instant.getTime())) {
    throw new DateRangeError("Invalid current time");
  }
  const todayParts = makeZonedParts(resolvedTimezone)(instant);
  const today = {
    year: todayParts.year,
    month: todayParts.month,
    day: todayParts.day,
  };

  let startYmd;
  let endYmd;
  if (resolvedRange === "custom") {
    if (!hasStart || !hasEnd) {
      throw new DateRangeError("startDate and endDate are required when range=custom");
    }
    startYmd = parseYmd(startDate, "startDate");
    endYmd = parseYmd(endDate, "endDate");
    const span = diffCalendarDays(startYmd, endYmd);
    if (span < 0) {
      throw new DateRangeError("endDate must be on or after startDate");
    }
    if (span + 1 > MAX_RANGE_DAYS) {
      throw new DateRangeError(`Range cannot exceed ${MAX_RANGE_DAYS} calendar days`);
    }
  } else if (resolvedRange === "today") {
    startYmd = today;
    endYmd = today;
  } else if (resolvedRange === "yesterday") {
    startYmd = addCalendarDays(today, -1);
    endYmd = startYmd;
  } else if (resolvedRange === "last7") {
    startYmd = addCalendarDays(today, -6);
    endYmd = today;
  } else {
    startYmd = { ...today, day: 1 };
    endYmd = today;
  }

  return {
    range: resolvedRange,
    startDate: formatYmd(startYmd),
    endDate: formatYmd(endYmd),
    timezone: resolvedTimezone,
    startUtc: startOfLocalDayUtc(startYmd, resolvedTimezone),
    endUtcExclusive: startOfLocalDayUtc(addCalendarDays(endYmd, 1), resolvedTimezone),
    dates: listLocalDates(startYmd, endYmd),
  };
}

module.exports = {
  DEFAULT_TIMEZONE,
  MAX_RANGE_DAYS,
  ALLOWED_RANGES,
  DateRangeError,
  resolveTimeZone,
  formatYmd,
  parseYmd,
  addCalendarDays,
  diffCalendarDays,
  listLocalDates,
  startOfLocalDayUtc,
  resolveSaleSummaryRange,
};
