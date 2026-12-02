export function getSwatchStyle(color) {
    if (!color) {
        return { backgroundColor: "transparent" };
    }

    if (color.type === "Metallic" && color.metallic) {
        return {
            background: `radial-gradient(
				circle at 32% 28%,
				${color.metallic.highlight} 0%,
				${color.metallic.mid} 32%,
				${color.metallic.shadow} 78%,
				${color.metallic.shadow} 100%
			)`,
        };
    }

    return {
        backgroundColor: color.hex,
    };
}