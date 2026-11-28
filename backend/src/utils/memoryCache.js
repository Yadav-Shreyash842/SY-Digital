/**
 * Lightweight in-memory TTL cache for public read endpoints.
 */
const createMemoryCache = (ttlMs) => {
    let entry = { data: null, expiresAt: 0 };

    return {
        get: () => (entry.data !== null && entry.expiresAt > Date.now() ? entry.data : null),
        set: (data) => {
            entry = { data, expiresAt: Date.now() + ttlMs };
            return data;
        },
        clear: () => {
            entry = { data: null, expiresAt: 0 };
        },
    };
};

module.exports = createMemoryCache;
