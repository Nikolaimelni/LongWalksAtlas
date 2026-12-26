import type { Position } from "geojson";
import type { TrailFile } from "../src/features/trails/trail-schema.ts";
import { siteUrl } from "../src/shared/site.ts";

const entities: Record<string, string> = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
};

const escapeXml = (text: string) =>
	text.replace(/[&<>"]/g, (c) => entities[c] ?? c);

export function toGpx(
	trail: Pick<TrailFile, "slug" | "name">,
	lines: readonly Position[][],
): string {
	const name = escapeXml(trail.name.original);
	const segments = lines.map((line) => {
		const points = line.map(
			([lng = 0, lat = 0]) =>
				`<trkpt lat="${lat.toFixed(6)}" lon="${lng.toFixed(6)}"/>`,
		);
		return `<trkseg>\n${points.join("\n")}\n</trkseg>`;
	});
	return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Long Walks Atlas" xmlns="http://www.topografix.com/GPX/1/1">
<metadata>
<name>${name}</name>
<copyright author="OpenStreetMap contributors">
<license>https://opendatacommons.org/licenses/odbl/1-0/</license>
</copyright>
<link href="${siteUrl}/en/trail/${trail.slug}/"/>
</metadata>
<trk>
<name>${name}</name>
${segments.join("\n")}
</trk>
</gpx>
`;
}
