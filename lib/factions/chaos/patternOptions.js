export const patterns = [
	"alternating",
	"arms",
	"basic",
	"center",
	"half",
	"legs",
	"quarter",
	"shoulders",
];

export function getSwatchIndices({ colors, pattern }) {
	if (pattern === "basic") {
		return [0, 2, 3].filter((i) => colors[i]);
	}
	return colors.map((_, i) => i).filter((i) => colors[i]);
}
