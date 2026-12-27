// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://a145c78d04483231855a1ea71175cc89@o4511644168093696.ingest.de.sentry.io/4511644178120784",

  // Add optional integrations for additional features
  integrations: [Sentry.replayIntegration()],

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,
  // Enable logs to be sent to Sentry
  enableLogs: true,

  // Define how likely Replay events are sampled.
  // This sets the sample rate to be 10%. You may want this to be 100% while
  // in development and sample at a lower rate in production
  replaysSessionSampleRate: 0.1,

  // Define how likely Replay events are sampled when an error occurs.
  replaysOnErrorSampleRate: 1.0,

  // Enable sending user PII (Personally Identifiable Information)
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
  sendDefaultPii: true,

  denyUrls: [/google-analytics\.com/, /googletagmanager\.com/],

  beforeBreadcrumb(breadcrumb) {
    if (
      breadcrumb.category === 'fetch' &&
      (breadcrumb.data?.url?.includes('google-analytics.com') ||
        breadcrumb.data?.url?.includes('googletagmanager.com'))
    ) {
      return null;
    }
    return breadcrumb;
  },

  beforeSend(event, hint) {
    const err = hint?.originalException;
    if (err instanceof Error && err.name === "DisconnectError") {
      return null;
    }
    return event;
  },
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
