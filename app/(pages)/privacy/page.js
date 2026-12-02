export const metadata = {
	title: "Privacy Policy",
	description:
		"Learn how Chapter Generator handles privacy, browser storage, website analytics, and third-party services.",
	alternates: {
		canonical: "/privacy",
	},
	openGraph: {
		title: "Privacy Policy",
		description:
			"Learn how Chapter Generator handles data, browser storage, and website analytics.",
		url: "/privacy",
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
		title: "Privacy Policy",
		description:
			"Learn how Chapter Generator handles data, browser storage, and website analytics.",
		images: ["/card.png"],
	},
};

export default function Page() {
	return (
		<section className="info-content">
			<h1>Privacy Policy</h1>
			<p className="text-sm text-base-content/60">
				Last updated: December 2, 2026
			</p>
			<p>
				This privacy policy explains how Chapter Generator handles
				information when you use the website, including browser storage,
				website analytics, and third-party services.
			</p>

			<h2>1. About the Project</h2>
			<p>
				<strong>Chapter Generator</strong> is an independently maintained,
				fan-made hobby project designed to help tabletop hobbyists generate
				and customize colour schemes.
			</p>

			<h2>2. Hosting, Analytics & Performance</h2>
			<p>
				Chapter Generator is hosted on Vercel. As part of providing its
				hosting infrastructure, Vercel may process technical information
				such as IP addresses, browser information, request logs, and
				diagnostic data. For more information, see the{" "}
				<a
					href="https://vercel.com/legal/privacy-notice"
					target="_blank"
					rel="noopener noreferrer"
					className="link"
				>
					Vercel Privacy Notice
				</a>
				.
			</p>
			<p>
				<strong>Vercel Web Analytics</strong> is used to understand how
				visitors use the website and guide future improvements. It may
				collect information such as pages visited, referring websites,
				browser and operating system information, device type, and
				approximate geographic location. Vercel Web Analytics does not
				use cookies and provides aggregated visitor statistics.
				For more information, see{" "}
				<a
					href="https://vercel.com/docs/analytics/privacy-policy"
					target="_blank"
					rel="noopener noreferrer"
					className="link"
				>
					Web Analytics Privacy
				</a>
				.
			</p>
			<p>
				<strong>Vercel Speed Insights</strong> is used to monitor website
				performance, including loading times, responsiveness, and rendering
				performance. It may collect technical information about your
				browser, device, network connection, and approximate geographic
				location. These measurements are used to improve the website
				and are not intended to identify individual visitors. For more
				information, see{" "}
				<a
					href="https://vercel.com/docs/speed-insights/privacy-policy"
					target="_blank"
					rel="noopener noreferrer"
					className="link"
				>
					Speed Insights Privacy
				</a>
				.
			</p>

			<h2>3. Browser Storage</h2>
			<p>
				Chapter Generator uses browser storage to preserve preferences
				and improve functionality without requiring a user account.
			</p>
			<p>
				<strong>Local Storage:</strong> Local storage may be used to retain
				generator settings, colour and pattern preferences, scheme history,
				and other interface preferences. This information is stored in your
				browser and may remain available after you close the website or
				restart your browser.
			</p>
			<p>
				<strong>Session Storage:</strong> Session storage may be used to
				retain temporary information while you use the website. This
				information is typically cleared when the associated browser tab
				is closed.
			</p>
			<p>
				You can remove locally stored information at any time through your
				browser&apos;s site data or privacy settings. Clearing this information
				may reset your preferences, remove locally saved schemes, or affect
				certain website features.
			</p>

			<h2>4. External Websites</h2>
			<p>
				Chapter Generator may contain links to external websites. These websites
				operate independently and are subject to their own privacy policies.
				Chapter Generator is not responsible for their privacy practices.
			</p>

			<h2>5. Changes to This Policy</h2>
			<p>
				This privacy policy may be updated as Chapter Generator evolves or
				as new features and services are introduced. The date at the top
				of this page indicates when the policy was last revised.
			</p>

			<h2>6. Contact</h2>
			<p>
				If you have any questions about this privacy policy, how information
				is handled, or would like to make a privacy-related request, you
				can contact me at{" "}
				<a href="mailto:james@jsundby.dev" className="link">
					james@jsundby.dev
				</a>
				. If you contact me directly, your email address and any information
				you provide may be retained as necessary to respond to your inquiry.
			</p>
		</section>
	);
}