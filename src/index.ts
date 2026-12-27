import { ASSET_SCREENSHOT_KINDS, createStandardScreenshotPlan } from "@plasius/asset-contracts";

export { summarizeReviewFindings } from "./review-findings.js";
export type { ReviewFindingLike, ReviewFindingSummary } from "./review-findings.js";
export * from "./review-report.js";
export * from "./model-review.js";

export const ASSET_REVIEW_PACKAGE = "@plasius/asset-review";

export const REVIEW_CAPTURE_KINDS = ASSET_SCREENSHOT_KINDS;

export type ReviewCaptureKind = typeof REVIEW_CAPTURE_KINDS[number];

export interface ReviewCaptureRequest {
  readonly kind: ReviewCaptureKind;
  readonly cameraPreset: string;
  readonly width: number;
  readonly height: number;
  readonly debugView?: string;
}

/** Build frozen review requests from the canonical plan of whole pixel dimensions. */
export function createStandardReviewCaptureRequests(
  width: number | undefined = undefined,
  height: number | undefined = undefined
): readonly ReviewCaptureRequest[] {
  const plan = createStandardScreenshotPlan(width, height);
  return Object.freeze(
    plan.map(({ kind, width, height }) =>
      Object.freeze({
        kind,
        cameraPreset: kind,
        width,
        height,
        debugView: kind.includes("debug") || kind.includes("wireframe") ? kind : undefined,
      })
    )
  );
}
