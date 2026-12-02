import { getSwatchStyle } from "@/utils/getSwatchStyle";

export default function PaintPalette({ colors = [] }) {
    const paints = colors.filter((color) => color?.name);

    if (!paints.length) return null;

    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-sm font-bold">
                Paint Palette
            </h2>

            <div className="divide-y divide-base-300">
                {paints.map((color, index) => (
                    <div
                        key={`${color.hex}-${index}`}
                        className="flex items-center gap-3 py-2"
                    >
                        <div
                            className="size-10 shrink-0 border border-base-content/15"
                            style={getSwatchStyle(color)}
                        />

                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold">
                                {color.name}
                            </p>

                            <p className="text-xs text-base-content/65">
                                {[color.brand, color.type]
                                    .filter(Boolean)
                                    .join(" · ")}
                            </p>
                        </div>

                        <span className="font-mono text-xs text-base-content/65">
                            {color.hex?.toUpperCase()}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}