import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  hasCloudPublicConfig,
  resolveCloudPublicConfig,
  resolveRelayTracingConfig,
} from "./publicConfig.ts";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("personal build cloud configuration", () => {
  it.each(["https://app.t3.codes", "http://localhost:3773", "https://machine.example.ts.net"])(
    "does not activate cloud authentication or tracing on %s",
    (origin) => {
      vi.stubGlobal("window", { location: new URL(origin) });
      vi.stubEnv("VITE_CLERK_PUBLISHABLE_KEY", "pk_test_example");
      vi.stubEnv("VITE_CLERK_JWT_TEMPLATE", "t3-relay");
      vi.stubEnv("VITE_T3CODE_RELAY_URL", "https://relay.example.test");
      vi.stubEnv("VITE_RELAY_OTLP_TRACES_URL", "https://traces.example.test");
      vi.stubEnv("VITE_RELAY_OTLP_TRACES_DATASET", "test");
      vi.stubEnv("VITE_RELAY_OTLP_TRACES_TOKEN", "test-token");
      expect(hasCloudPublicConfig()).toBe(false);
      expect(resolveCloudPublicConfig().clerkPublishableKey).toBeNull();
      expect(resolveCloudPublicConfig().relayUrl).toBeNull();
      expect(resolveRelayTracingConfig()).toBeNull();
    },
  );
});
