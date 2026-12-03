export const patterns = [
	"accipiters",
	"arms",
	"blazoned",
	"centered",
	"crusader",
	"disciple",
	"eradicant",
	"half",
	"legs",
	"quarter",
	"scythes",
	"shoulders",
	"talons",
];

export function getSwatchIndices({ colors = [] }) {
	const areColorsDifferent = colors[0]?.hex !== colors[1]?.hex;

	return areColorsDifferent
		? [0, 1, 2].filter((i) => colors[i])
		: [0, 2].filter((i) => colors[i]);
}
