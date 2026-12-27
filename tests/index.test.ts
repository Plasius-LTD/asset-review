import { ASSET_SCREENSHOT_KINDS } from "@plasius/asset-contracts";
import { describe, expect, it } from "vitest";
import { REVIEW_CAPTURE_KINDS, createStandardReviewCaptureRequests, summarizeReviewFindings } from "../src/index.js";

describe("asset review", () => {
  it("builds the standard capture pack", () => {
    const requests = createStandardReviewCaptureRequests(1200, 800);
    expect(requests.map((request) => request.kind)).toEqual(REVIEW_CAPTURE_KINDS);
    expect(requests[0]?.width).toBe(1200);
    expect(requests.find((request) => request.kind === "normal-debug")?.debugView).toBe("normal-debug");
    expect(requests.find((request) => request.kind === "hero")?.debugView).toBeUndefined();
  });

  it("preserves canonical order, camera presets and frozen capture records", () => {
    expect(REVIEW_CAPTURE_KINDS).toBe(ASSET_SCREENSHOT_KINDS);
    for (const [width, height] of [[1, 1], [1200, 800], [Number.MAX_SAFE_INTEGER, 1]] as const) {
      const requests = createStandardReviewCaptureRequests(width, height);
      expect(requests).toHaveLength(12);
      expect(Object.isFrozen(requests)).toBe(true);
      expect(requests.every(Object.isFrozen)).toBe(true);
      expect(requests).toStrictEqual(ASSET_SCREENSHOT_KINDS.map((kind) => ({
        kind,
        cameraPreset: kind,
        width,
        height,
        debugView: kind === "normal-debug" || kind === "wireframe-density" ? kind : undefined,
      })));
    }
  });

  it("defaults the two dimensions independently", () => {
    expect(createStandardReviewCaptureRequests.length).toBe(0);
    const create = createStandardReviewCaptureRequests;
    expect(create()).toStrictEqual(create(1600, 1000));
    expect(create(undefined, 720)).toStrictEqual(create(1600, 720));
    expect(create(1920)).toStrictEqual(create(1920, 1000));
  });

  it.each([0, -1, 0.5, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rejects invalid pixel count %s on either axis",
    (invalid) => {
      expect(() => createStandardReviewCaptureRequests(invalid, 800)).toThrow(RangeError);
      expect(() => createStandardReviewCaptureRequests(1200, invalid)).toThrow(RangeError);
    }
  );

  it("summarizes blocking findings", () => {
    expect(summarizeReviewFindings([{ severity: "warning" }, { severity: "blocking" }])).toEqual({
      blocking: 1,
      warnings: 1,
      informational: 0,
      passed: false,
    });

    expect(summarizeReviewFindings([{ severity: "info" }])).toEqual({
      blocking: 0,
      warnings: 0,
      informational: 1,
      passed: true,
    });
  });
});
