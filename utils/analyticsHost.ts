// Analytics should only count real visits to the main site: not localhost,
// Vercel preview URLs, or any *.harshmuriki.com subdomain.
const TRACKED_HOSTS = new Set(['harshmuriki.com', 'www.harshmuriki.com']);

export const isTrackedHost = (hostname: string): boolean => TRACKED_HOSTS.has(hostname);

export const isTrackedUrl = (url: string): boolean => {
	try {
		return isTrackedHost(new URL(url).hostname);
	} catch {
		return false;
	}
};
