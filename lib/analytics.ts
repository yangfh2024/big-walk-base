type AnalyticsEnvironment = {
  NEXT_PUBLIC_GA_MEASUREMENT_ID?: string;
  NEXT_PUBLIC_CLARITY_PROJECT_ID?: string;
};

export type AnalyticsConfig = Readonly<{
  gaMeasurementId?: string;
  clarityProjectId?: string;
}>;

function validateOptionalId(
  variableName: keyof AnalyticsEnvironment,
  value: string | undefined,
  expectedPattern: RegExp,
): string | undefined {
  if (value === undefined || value === "") {
    return undefined;
  }

  if (!expectedPattern.test(value)) {
    throw new Error(`${variableName} has invalid value: ${value}`);
  }

  return value;
}

export function readAnalyticsConfig(
  environment: AnalyticsEnvironment = process.env,
): AnalyticsConfig {
  const gaMeasurementId = validateOptionalId(
    "NEXT_PUBLIC_GA_MEASUREMENT_ID",
    environment.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    /^G-[A-Z0-9]{6,20}$/,
  );
  const clarityProjectId = validateOptionalId(
    "NEXT_PUBLIC_CLARITY_PROJECT_ID",
    environment.NEXT_PUBLIC_CLARITY_PROJECT_ID,
    /^[a-z0-9]{6,20}$/,
  );

  return {
    ...(gaMeasurementId ? { gaMeasurementId } : {}),
    ...(clarityProjectId ? { clarityProjectId } : {}),
  };
}
