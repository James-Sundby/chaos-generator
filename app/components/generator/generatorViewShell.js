import GeneratorActions from "@/app/components/generator/generatorActions";
import GeneratorModelProvider from "@/app/components/generator/generatorModelProvider";
import GeneratorModelSwitcher from "@/app/components/generator/generatorModelSwitcher";
import PaintPalette from "@/app/components/generator/paintPalette";

function formatLabel(value) {
	if (!value) return "";

	if (String(value).toLowerCase() === "splitcomplementary") {
		return "Split Complementary";
	}

	return String(value)
		.replace(/([a-z])([A-Z])/g, "$1 $2")
		.replace(/[-_]/g, " ")
		.replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function GeneratorViewShell({
	generatorKey,
	generator,
	band,
	defaultModelKey,
	TradingCardPane,
}) {
	const copy = generator.copy ?? {};
	const faction = generator.faction ?? {};

	const modelOptions = generator.modelOptions ?? [];
	const hasMultipleModels = modelOptions.length > 1;

	const displayName =
		band?.name ??
		band?.warbandName ??
		`Unknown ${generator.variant}`;

	const prettyMode = formatLabel(band?.mode);
	const prettyPattern = formatLabel(band?.pattern);

	return (
		<GeneratorModelProvider
			modelOptions={modelOptions}
			defaultModelKey={defaultModelKey}
		>
			<section
				data-generator-view
				className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col items-center gap-3 md:my-auto md:grid md:min-h-auto md:max-h-170 md:flex-auto md:grid-cols-[repeat(2,minmax(0,420px))] md:items-stretch md:justify-center md:gap-6 lg:gap-16"
			>
				{/* Trading card column */}
				<div className="flex min-h-0 w-full flex-1 flex-col items-center overflow-y-auto md:min-w-0 md:overflow-visible">
					<div className="flex min-h-full w-full max-w-105 shrink-0 flex-col md:min-h-0 md:flex-auto">
						<TradingCardPane
							band={band}
							displayName={displayName}
						/>
					</div>
				</div>

				{/* Information and actions column */}
				<div className="flex w-full max-w-105 shrink-0 flex-col md:min-w-0 md:justify-between md:gap-4">
					{/* Desktop heading */}
					<div className="hidden md:block">
						<h1 className="text-3xl font-black uppercase leading-none tracking-tight lg:text-4xl">
							{displayName}
						</h1>

						<p
							className={`mt-2 text-sm font-semibold ${faction.textClass ?? ""
								}`}
						>
							{copy.classification ?? generator.variant}
						</p>
					</div>

					{/* Desktop model switcher */}
					{hasMultipleModels && (
						<div className="hidden md:block">
							<h2 className="mb-2 text-sm font-bold">
								Model
							</h2>

							<GeneratorModelSwitcher
								className="join flex w-full"
							/>
						</div>
					)}

					{/* Desktop paint palette */}
					<div className="hidden md:block">
						<PaintPalette colors={band?.colors} />
					</div>

					{/* Desktop scheme metadata */}
					<div className="hidden border-t border-base-300 pt-4 md:block">
						<dl className="grid grid-cols-2 gap-4">

							{prettyPattern && (
								<div>
									<dt className="text-xs text-base-content/65">
										Pattern
									</dt>

									<dd className="mt-1 text-sm font-semibold">
										{prettyPattern}
									</dd>
								</div>
							)}

							{prettyMode && (
								<div>
									<dt className="text-xs text-base-content/65">
										Palette Mode
									</dt>

									<dd className="mt-1 text-sm font-semibold">
										{prettyMode}
									</dd>
								</div>
							)}

							{band?.source && (
								<div>
									<dt className="text-xs text-base-content/65">
										{copy.sourceLabel ?? "Source"}
									</dt>

									<dd className="mt-1 text-sm font-semibold">
										{band.source}
									</dd>
								</div>
							)}

						</dl>
					</div>

					{/* Generator actions */}
					<div className="shrink-0 border-t border-base-300 pt-3 pb-[env(safe-area-inset-bottom)] md:pb-0 md:pt-4">
						<GeneratorActions
							createAction={generator.createAction}
							noun={generator.noun}
							variant={generator.variant}
							painterPath={generator.painterPath}
							basePath={generator.basePath}
							copy={copy}
							group={generator.group}
							generatorKey={generatorKey}
							band={band}
							displayName={displayName}
						/>
					</div>

				</div>
			</section>
		</GeneratorModelProvider>
	);
}