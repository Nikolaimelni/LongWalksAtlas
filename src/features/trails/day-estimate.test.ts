import { describe, expect, it } from "vitest";
import { estimateDays } from "./day-estimate";

describe("estimateDays", () => {
	it("assumes 20 to 25 km a day", () => {
		expect(estimateDays(500, 1200)).toEqual({ min: 20, max: 25 });
	});

	it("never says zero days", () => {
		expect(estimateDays(8, 1200)).toEqual({ min: 1, max: 1 });
	});

	it("gives no figure where altitude sets the pace", () => {
		expect(estimateDays(54, 2990)).not.toBeNull();
		expect(estimateDays(54, 3000)).toBeNull();
		expect(estimateDays(54, 5320)).toBeNull();
	});

	it("gives no figure when the height is not known", () => {
		expect(estimateDays(54, undefined)).toBeNull();
	});
});
