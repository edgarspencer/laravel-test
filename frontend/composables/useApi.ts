export function useApi() {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase as string

  return {
    baseURL,

    async get<T>(path: string): Promise<T> {
      return await $fetch<T>(path, { baseURL })
    },

    async post<T>(path: string, body: object): Promise<T> {
      return await $fetch<T>(path, { baseURL, method: 'POST', body })
    },

    async put<T>(path: string, body: object): Promise<T> {
      return await $fetch<T>(path, { baseURL, method: 'PUT', body })
    },
  }
}
