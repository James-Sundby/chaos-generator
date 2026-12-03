export const patterns = [
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"9",
	"10",
	"11",
];

export function getSwatchIndices({ colors }) {
	const areColorsDifferent = colors[0]?.hex !== colors[1]?.hex;
	return areColorsDifferent
		? [0, 1, 2].filter((i) => colors[i])
		: [0, 2].filter((i) => colors[i]);
}
