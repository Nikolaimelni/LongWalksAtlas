import { useTranslation } from "react-i18next";
import type { TrailStage } from "./trail-schema";
import { useTrailFormat } from "./use-trail-format";

type Props = {
	stages: readonly TrailStage[];
	slug: string;
	className?: string;
};

const clock = (minutes: number) =>
	`${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;

export function TrailStages({ stages, slug, className }: Props) {
	const { t } = useTranslation();
	const format = useTrailFormat();
	return (
		<section aria-labelledby="stages" className={className}>
			<h2 id="stages" className="font-display text-xl font-semibold">
				{t("trail.stages")}
			</h2>
			<table className="mt-3 w-full text-sm tabular-nums">
				<thead className="text-left text-muted">
					<tr>
						<th scope="col" className="py-2 pr-3 font-normal">
							{t("trail.stage")}
						</th>
						<th scope="col" className="py-2 pr-3 text-right font-normal">
							{t("trail.length")}
						</th>
						<th scope="col" className="py-2 text-right font-normal">
							{t("trail.duration")}
						</th>
					</tr>
				</thead>
				<tbody>
					{stages.map((stage, i) => (
						<tr key={stage.to} className="border-t border-line align-top">
							<th scope="row" className="py-2 pr-3 text-left font-medium">
								{i + 1}. {stage.from} – {stage.to}
							</th>
							<td className="py-2 pr-3 text-right whitespace-nowrap">
								{format.stageKm(stage.km)}
							</td>
							<td className="py-2 text-right whitespace-nowrap">
								{clock(stage.minutes)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<p className="mt-3 text-sm text-muted">
				<a
					href={`/data/gpx/${slug}.gpx`}
					download
					className="font-medium text-ink underline"
				>
					{t("trail.gpx")}
				</a>
				. {t("trail.gpxNote")}
			</p>
		</section>
	);
}
