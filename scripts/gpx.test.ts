import { describe, expect, it } from "vitest";
import { toGpx } from "./gpx.ts";

const trail = { slug: "test-way", name: { original: "Cliffs & <Dunes>" } };

describe("toGpx", () => {
	it("writes latitude and longitude the right way round", () => {
		expect(toGpx(trail, [[[-8.8067936, 37.9275636]]])).toContain(
			'<trkpt lat="37.927564" lon="-8.806794"/>',
		);
	});

	it("keeps separate pieces of line as separate segments", () => {
		const gpx = toGpx(trail, [
			[
				[1, 2],
				[3, 4],
			],
			[
				[5, 6],
				[7, 8],
			],
		]);
		expect(gpx.match(/<trkseg>/g)).toHaveLength(2);
	});

	it("escapes the name and credits OpenStreetMap", () => {
		const gpx = toGpx(trail, []);
		expect(gpx).toContain("<name>Cliffs &amp; &lt;Dunes&gt;</name>");
		expect(gpx).toContain('<copyright author="OpenStreetMap contributors">');
	});
});
