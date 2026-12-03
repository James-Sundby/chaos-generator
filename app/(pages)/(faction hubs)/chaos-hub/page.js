import { createWarbandAndGo } from "@/app/(actions)/serverActions";
import FactionHub from "@/app/components/factionHub";
import { meta as chaosMeta } from "@/lib/factions/chaos/meta";

export const metadata = {
	title: "Chaos Forge",
	description:
		"Generate corrupted paint schemes for Chaos Space Marines, traitor warbands, and profane heraldry inspired by the Long War.",
	alternates: {
		canonical: "/chaos-hub",
	},
	openGraph: {
		title: "Chaos Forge | Chapter Generator",
		description:
			"Generate corrupted paint schemes for Chaos Space Marines, traitor warbands, and profane heraldry inspired by the Long War.",
		url: "/chaos-hub",
		images: [
			{
				url: "/card.png",
				width: 1200,
				height: 630,
				alt: "Line-art image of a Space Marine. Text overlay: Stuck with primer? Generate a chapter and break the block.",
			},
		],
	},
	twitter: {
		title: "Chaos Forge | Chapter Generator",
		description:
			"Generate corrupted paint schemes for Chaos Space Marines, traitor warbands, and profane heraldry inspired by the Long War.",
		images: ["/card.png"],
	},
};

const testPaint = { name: "Test", hex: "#d6d6d6", type: "Base" };

const chaosCards = [
	{
		key: "chaos-marines",
		label: "Heretic Astartes",
		title: "CHAOS\nSPACE\nMARINES",
		mobileTitle: "CHAOS MARINES",
		// body: "Forge corrupted schemes worthy of traitor warbands, blasphemous heraldry, and armour long given over to ruin.",
		href: "/chaos",
		createAction: createWarbandAndGo,
		noun: chaosMeta.noun,
		generateLabel: chaosMeta.copy.generateLabel,
		accentBarClass: chaosMeta.faction.accentBarClass,
		badgeClass: chaosMeta.faction.badgeClass,
		buttonClass: chaosMeta.buttonTheme,
		borderClass: "border-faction-chaos",
		ghostModel: "chaos",
		ghostModelProps: {
			primary: testPaint,
			secondary: testPaint,
			accent: testPaint,
			edge: testPaint,
			pattern: "Basic",
		},
		status: "live",
	},
];

export default function ChaosHubPage() {
	return (
		<FactionHub
			title="Chaos"
			intro="The forces of Chaos seek nothing but to follow the whims of their dark masters, bringing ruin and damnation to the galaxy. Here you can generate the profane paint schemes of corrupted Space Marines loyal to the Warp."
			cards={chaosCards}
			cogitator={{
				eyebrow: "Heretic Archive",
				title: "Corruption Notice",
				lines: [
					"> Archive purity: COMPROMISED // they are in the system",
					"> Profane records detec— detec— detected.",
					"> Warband identities unstable: ᛉdesignation drift escalatingᛉ.",
					"> Proceed with suspicion. Trust nothing. Trust n̷o̷t̷h̷i̷n̷g̷.",
				],
			}}
			meta={{
				archive: "Heretic Archive",
				era: "M41",
				location: "Eye of Terror // Classified",
				status: "Status: Compromised",
				statusClassName: "text-faction-chaos",
			}}
		/>
	);
}
