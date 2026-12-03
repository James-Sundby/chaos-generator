export const patterns = ["1", "2", "3", "4", "5", "6", "7"];

export function getSwatchIndices({ colors }) {
	return [0, 1, 2, 3].filter((i) => colors[i]);
}
