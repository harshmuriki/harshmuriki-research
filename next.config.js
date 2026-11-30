const { execSync } = require('child_process');

// "Last updated" = date of the latest git commit; fall back to build time.
const getLastUpdated = () => {
	try {
		return execSync('git log -1 --format=%cI').toString().trim();
	} catch {
		return new Date().toISOString();
	}
};

const nextConfig = {
	poweredByHeader: false,
	swcMinify: true,
	// Enable static HTML export with the App Router
	output: 'export',
	// Ensure compatibility if using next/image
	images: { unoptimized: true },
	env: {
		NEXT_PUBLIC_LAST_UPDATED: getLastUpdated(),
	},
};

module.exports = nextConfig;
