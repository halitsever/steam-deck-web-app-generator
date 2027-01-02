/** lsfg-vk only paces frames through Vsync, so real frames x multiplier has to equal the refresh rate of the screen. */
export interface FrameGenPlan {
  multiplier: number;
  /** Real frames per second to hold the game at. */
  cap: number;
  refresh: number;
}

/** Below this the game itself reacts too slowly, and generated frames do not change that. */
export const MIN_REAL_FPS = 30;

/** Every exact fit for a screen, most real frames first. */
export const frameGenPlans = (refresh: number): FrameGenPlan[] => [2, 3, 4].map((multiplier) => ({ multiplier, cap: refresh / multiplier, refresh })).filter((p) => Number.isInteger(p.cap) && p.cap >= 20);

/** The plan with the most real frames that the game can hold, or null when it is too slow for all of them. */
export const pickFrameGen = (refresh: number, steadyFps: number): FrameGenPlan | null => frameGenPlans(refresh).find((p) => p.cap <= steadyFps) ?? null;

export type FrameGenAdvice = "unneeded" | "trade" | "good" | "slow" | "too-slow";

export const frameGenAdvice = (refresh: number, steadyFps: number): FrameGenAdvice => {
  const plan = pickFrameGen(refresh, steadyFps);
  if (steadyFps >= refresh) return "unneeded";
  if (!plan) return "too-slow";
  if (plan.cap < MIN_REAL_FPS) return "slow";
  return steadyFps >= plan.cap * 1.3 ? "trade" : "good";
};
