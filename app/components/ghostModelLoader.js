"use client";

import dynamic from "next/dynamic";

const SpaceMarineGhost = dynamic(
	() => import("@/lib/factions/chapter/models/spaceMarine"),
	{
		ssr: false,
		loading: () => null,
	},
);

const ChaosMarineGhost = dynamic(
	() => import("@/lib/factions/chaos/models/chaosSpaceMarine"),
	{
		ssr: false,
		loading: () => null,
	},
);

const EldarAvengerGhost = dynamic(
	() => import("@/lib/factions/eldar/models/eldarAvenger"),
	{
		ssr: false,
		loading: () => null,
	},
);

const SisterOfBattleGhost = dynamic(
	() => import("@/lib/factions/sisters/models/sisterOfBattle"),
	{
		ssr: false,
		loading: () => null,
	},
);

const FireWarriorGhost = dynamic(
	() => import("@/lib/factions/tau/models/fireWarrior"),
	{
		ssr: false,
		loading: () => null,
	},
);

const modelMap = {
	chapter: SpaceMarineGhost,
	chaos: ChaosMarineGhost,
	eldar: EldarAvengerGhost,
	sisters: SisterOfBattleGhost,
	tau: FireWarriorGhost,
};

export default function GhostModelLoader({ model, modelProps }) {
	const GhostModel = modelMap[model];
	if (!GhostModel) return null;

	return (
		<div
			aria-hidden="true"
			className="absolute right-1 top-1 h-full w-fit opacity-[0.1]"
		>
			<GhostModel {...modelProps} />
		</div>
	);
}
