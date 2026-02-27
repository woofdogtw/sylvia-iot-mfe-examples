/**
 * Returns the base URL and the shell-provided HTTP client for API calls.
 * The http client handles Bearer token injection, 401 retry, and login redirect.
 */
export function useApi() {
  const base = window.config?.loraIfroglab?.baseUrl || ''
  const http = window.sylviaShell.httpClient
  return { base, http }
}
