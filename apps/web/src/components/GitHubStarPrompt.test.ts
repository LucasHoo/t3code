import { EnvironmentId } from "@t3tools/contracts";
import { describe, expect, it, vi } from "vite-plus/test";

const { add, openExternal, runAtomCommand } = vi.hoisted(() => ({
  add: vi.fn(),
  openExternal: vi.fn(),
  runAtomCommand: vi.fn(),
}));

vi.mock("./ui/toast", () => ({ toastManager: { add, update: vi.fn(), close: vi.fn() } }));
vi.mock("../localApi", () => ({ readLocalApi: () => ({ shell: { openExternal } }) }));
vi.mock("@t3tools/client-runtime/state/runtime", () => ({ runAtomCommand }));

describe("recordPromptSent", () => {
  it("never checks GitHub star state or prompts in personal builds", async () => {
    const { recordPromptSent } = await import("./GitHubStarPrompt");
    for (let index = 0; index < 10; index += 1) {
      await recordPromptSent(EnvironmentId.make("environment-1"));
    }
    expect(runAtomCommand).not.toHaveBeenCalled();
    expect(add).not.toHaveBeenCalled();
    expect(openExternal).not.toHaveBeenCalled();
  });
});
