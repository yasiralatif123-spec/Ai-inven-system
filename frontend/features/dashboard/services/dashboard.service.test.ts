import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SaleSummaryRange, SaleSummaryResponse } from "../types";

vi.mock("../../../app/lib/api", () => ({
  apiFetch: vi.fn(),
}));

import { apiFetch } from "../../../app/lib/api";
import { fetchSaleOrderSummary } from "./dashboard.service";

const apiFetchMock = vi.mocked(apiFetch);

function mockResponse(ok: boolean, body: Record<string, unknown> = {}) {
  return {
    ok,
    status: ok ? 200 : 400,
    json: async () => body,
  } as unknown as Response;
}

describe("dashboard sale summary service", () => {
  beforeEach(() => {
    apiFetchMock.mockReset();
  });

  it.each<[string, SaleSummaryRange]>([
    ["today", "today"],
    ["yesterday", "yesterday"],
    ["last7", "last7"],
    ["thisMonth", "thisMonth"],
  ])("requests the %s sales summary range", async (_label, range) => {
    apiFetchMock.mockResolvedValue(mockResponse(true, {}));
    await fetchSaleOrderSummary(range);
    expect(apiFetchMock).toHaveBeenCalledWith(`/api/sale-orders/summary?range=${range}`);
  });

  it("sends startDate and endDate for a custom range", async () => {
    const payload = {} as SaleSummaryResponse;
    apiFetchMock.mockResolvedValue(mockResponse(true, payload));
    await fetchSaleOrderSummary("custom", "2026-12-01", "2026-12-02");
    expect(apiFetchMock).toHaveBeenCalledWith(
      "/api/sale-orders/summary?range=custom&startDate=2026-12-01&endDate=2026-12-02"
    );
  });

  it("omits custom dates when they are not both available", async () => {
    apiFetchMock.mockResolvedValue(mockResponse(true, {}));
    await fetchSaleOrderSummary("custom", "2026-12-01", "");
    expect(apiFetchMock).toHaveBeenCalledWith("/api/sale-orders/summary?range=custom");
  });

  it("returns the summary payload on success", async () => {
    const payload = {} as SaleSummaryResponse;
    apiFetchMock.mockResolvedValue(mockResponse(true, payload));
    await expect(fetchSaleOrderSummary("today")).resolves.toEqual(payload);
  });

  it("throws the backend message on failure", async () => {
    apiFetchMock.mockResolvedValue(
      mockResponse(false, { message: "startDate and endDate are required when range=custom" })
    );
    await expect(fetchSaleOrderSummary("custom")).rejects.toThrow(
      "startDate and endDate are required when range=custom"
    );
  });
});
