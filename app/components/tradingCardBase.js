import { getSwatchStyle } from "@/utils/getSwatchStyle";

export default function TradingCardBase({
	Model,
	modelProps,
	swatchIndices,
	colors = [],
	slug,
}) {
	const paletteNames = swatchIndices
		.map((i) => colors[i]?.name)
		.filter(Boolean);

	return (
		<div
			id="trading-card"
			className="relative flex w-full flex-1 flex-col overflow-hidden rounded-none border-4 border-primary bg-white text-neutral-content shadow-lg md:flex-auto md:border-8"
		>
			<div className="relative flex min-h-40 flex-1 items-center justify-center md:min-h-[clamp(200px,34dvh,320px)] md:flex-auto">
				<div className="absolute inset-2 flex items-center justify-center [&>svg]:h-full [&>svg]:w-full">
					<Model {...modelProps} />
				</div>
			</div>

			<div className="flex shrink-0 flex-col gap-2 bg-base-200 p-3 md:gap-3 md:p-4 ">
				<div className="flex h-6 gap-1 md:h-8">
					{swatchIndices.map((i) => (
						<div
							key={i}
							className="tooltip flex-1 rounded-none border border-black/5"
							data-tip={colors[i]?.name}
							style={getSwatchStyle(colors[i])}
							title={colors[i]?.name}
						/>
					))}
				</div>

				{paletteNames.length > 0 && (
					<p className="text-sm font-semibold leading-snug text-base-content">
						{paletteNames.join(", ")}
					</p>
				)}

				<p className="max-w-full break-all border-t border-base-content/20 pt-2 font-mono text-xs text-base-content/65">
					<span className="font-bold">ID: </span>
					{slug}
				</p>
			</div>
		</div>
	);
}
