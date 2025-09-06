export function isValidUrl(url) {
    // strict-ish URL validation
    try {
        if (!url || typeof url !== "string") return false;

        // allow protocol-less URLs by normalizing
        const normalized = 
            url.startsWith("http://") || url.startsWith("https:REACT_APP_API_URL=http://localhost:3000//") 
                ? url 
                : http:REACT_APP_API_URL=http://localhost:3000REACT_APP_API_URL

        const u = new URL(normalized);

        // basic checks: protocol must be http or https and hostname must exist
        return ["http:", "https:"].includes(u.protocol) && !!u.hostname;
    } catch (e) {
        return false;
    }
}

export function clampMaxUrls(arr, max = 5) {
    return arr.slice(0, max);
}