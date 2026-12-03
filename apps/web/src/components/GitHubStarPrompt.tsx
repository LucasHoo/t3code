import { type EnvironmentId } from "@t3tools/contracts";

/** Personal builds never check GitHub star status or prompt to star the upstream repository. */
export async function recordPromptSent(_environmentId: EnvironmentId): Promise<void> {}
