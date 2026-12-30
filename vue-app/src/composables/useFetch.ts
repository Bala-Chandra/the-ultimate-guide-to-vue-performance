import { useCache } from "./useCache";
import { ref, shallowRef } from "vue";
import defu from "defu";

interface UseFetchOptions {
    ttl?: number;
    fetchOptions?: RequestInit;
    immediate?: boolean;
}

const TEN_MINUTES = 1000 * 60 * 10;

export function useFetch<T>(
    url: string,
    options?: UseFetchOptions
) {
    const data = shallowRef<T>();
    const error = shallowRef<unknown>();
    const loading = ref(false);

    const cache = useCache();

    const opts = defu(options ?? {}, {
        immediate: true,
        ttl: TEN_MINUTES,
        fetchOptions: {
            headers: {
                Accept: 'application/json'
            }
        }
    });

    const fetchData = async (): Promise<void> => {
        loading.value = true;
        error.value = undefined;

        try {
            const cachedData = cache.getItem<T>(url);

            if (cachedData !== undefined) {
                data.value = cachedData;
                return;
            }

            const response = await fetch(
                url,
                opts.fetchOptions
            );

            if (!response.ok) {
                throw new Error(
                    `HTTP Error: ${response.status}`
                );
            }

            const result: T = await response.json();

            data.value = result;

            cache.setItem<T>(url, result, opts.ttl);

        } catch (err: unknown) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    function refresh(): Promise<void> {
        cache.removeItem(url);
        return fetchData();
    }

    if (opts.immediate) {
        void fetchData();
    }

    return {
        data,
        error,
        loading,
        execute: fetchData,
        refresh
    };
}
