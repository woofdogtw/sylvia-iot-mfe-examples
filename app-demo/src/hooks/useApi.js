export function useApi() {
  return {
    base: window.config?.appDemo?.baseUrl ?? '',
    http: window.sylviaShell.httpClient,
  }
}
