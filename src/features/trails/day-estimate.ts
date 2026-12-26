import type { DayRange } from "./trail-schema.ts";

// When no source gives the days on foot of a trail below this height, they are worked
// out from the length at this pace, and the page says so. Shared by the data build and
// the text that explains it.
export const kmPerDay = { slow: 20, fast: 25 } as const;
export const estimateCeilingM = 3000;

export function estimateDays(
	km: number,
	highestPointM: number | undefined,
): DayRange | null {
	if (highestPointM === undefined || highestPointM >= estimateCeilingM) {
		return null;
	}
	return {
		min: Math.max(1, Math.round(km / kmPerDay.fast)),
		max: Math.max(1, Math.round(km / kmPerDay.slow)),
	};
}
