import { readAnalyticsConfig } from "@/lib/analytics";

export function AnalyticsScripts() {
  const { gaMeasurementId, clarityProjectId } = readAnalyticsConfig({
    NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    NEXT_PUBLIC_CLARITY_PROJECT_ID: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID,
  });

  return (
    <>
      {gaMeasurementId ? (
        <>
          <script
            async
            data-analytics-provider="google-analytics-loader"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
          />
          <script
            data-analytics-provider="google-analytics-config"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaMeasurementId}');`,
            }}
          />
        </>
      ) : null}
      {clarityProjectId ? (
        <script
          data-analytics-provider="microsoft-clarity"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${clarityProjectId}");`,
          }}
        />
      ) : null}
    </>
  );
}
