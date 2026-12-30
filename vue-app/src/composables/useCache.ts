interface CacheEntry<T> {
    value: T;
    expiration: number;
}

const cache = new Map<string, CacheEntry<unknown>>();

const TEN_MINUTES = 1000 * 60 * 10;

export function useCache() {

    function setItem<T>(
        key: string,
        value: T,
        ttl: number = TEN_MINUTES
    ): void {
        cache.set(key, {
            value,
            expiration: Date.now() + ttl
        });
    }

    function getValidEntry(key: string) {
        const entry = cache.get(key);

        if (!entry) return undefined;

        if (Date.now() >= entry.expiration) {
            cache.delete(key);
            return undefined;
        }

        return entry;
    }

    function getItem<T>(key: string): T | undefined {
        const entry = getValidEntry(key);

        return entry?.value as T | undefined;
    }

    function hasItem(key: string): boolean {
        return getValidEntry(key) !== undefined;
    }

    function removeItem(key: string): void {
        cache.delete(key);
    }

    function clearCache(): void {
        cache.clear();
    }

    return {
        setItem,
        getItem,
        hasItem,
        removeItem,
        clearCache
    };
}
