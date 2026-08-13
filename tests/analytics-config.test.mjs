import assert from "node:assert/strict";
import test from "node:test";
import { readAnalyticsConfig } from "../lib/analytics.ts";

test("missing analytics IDs disable both providers", () => {
  assert.deepEqual(readAnalyticsConfig({}), {});
});

test("valid analytics IDs are returned unchanged", () => {
  assert.deepEqual(
    readAnalyticsConfig({
      NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TEST123456",
      NEXT_PUBLIC_CLARITY_PROJECT_ID: "clarity1234",
    }),
    {
      gaMeasurementId: "G-TEST123456",
      clarityProjectId: "clarity1234",
    },
  );
});

test("an invalid GA4 measurement ID fails with its value", () => {
  assert.throws(
    () =>
      readAnalyticsConfig({
        NEXT_PUBLIC_GA_MEASUREMENT_ID: "UA-12345",
      }),
    /NEXT_PUBLIC_GA_MEASUREMENT_ID.*UA-12345/,
  );
});

test("an invalid Clarity project ID fails with its value", () => {
  assert.throws(
    () =>
      readAnalyticsConfig({
        NEXT_PUBLIC_CLARITY_PROJECT_ID: "bad project id",
      }),
    /NEXT_PUBLIC_CLARITY_PROJECT_ID.*bad project id/,
  );
});
