## Context

This is a new, standalone Quasar plugin with no existing code. The shell provides auth
infrastructure (Bearer token) and a plugin registration interface. The backend is a
read-only data API; no writes are required for this change.

## Goals / Non-Goals

**Goals:**
- Ship a minimal, working MFE plugin that displays the three LoRa data views
- Follow the same plugin interface contract as other shell plugins (e.g., mfe-example)
- Keep the plugin self-contained: no modifications to the shell or backend

**Non-Goals:**
- Write or send downlink data (read-only)
- Auto-poll or real-time updates (manual Refresh only)
- Pagination (backend returns at most 100 items per endpoint)

## Decisions

### 1. Standalone Quasar project; single `plugin.js` output with externalized deps

The shell monorepo hosts its own packages; external plugins are distributed as compiled
ES modules. Building this as a standalone Quasar project with `build.format: 'esm'`
produces `dist/plugin.js` that the shell can load at runtime, without coupling this
repo to the shell's toolchain.

Vue and Quasar are marked as **externals** (not bundled). Vue must be a singleton in
the browser—two copies of Vue break reactivity, `provide/inject`, and global component
registration. Quasar CSS would also be duplicated. The plugin relies on the shell
providing compatible versions of Vue and Quasar at runtime.

A fully-bundled `plugin.bundle.js` is not provided. The README documents the
external dependency requirement and the minimum compatible shell version.

### 2. Component-local state; no Pinia store

The data-viewer shows ephemeral, on-demand data (no shared state between views, no
cross-component coordination). A Pinia store would add complexity with no benefit.
Each tab component owns its own `list`, `loading`, and `search` reactive state.

### 3. Use `window.sylviaShell.httpClient` for all API calls

The shell exposes a pre-configured Axios instance at `window.sylviaShell.httpClient`
that automatically handles:
- `Authorization: Bearer <token>` injection
- 401 retry with refreshed token
- Redirect to login if refresh fails

External plugins must use this client instead of bundling their own Axios instance.
A thin `useApi.js` composable wraps it with the plugin's base URL:

```js
export function useApi() {
  const base = window.config?.loraIfroglab?.baseUrl || ''
  const http = window.sylviaShell.httpClient
  return { base, http }
}
```

Components construct full URLs as `${base}/lora-ifroglab/api/v1/...`.

### 4. Do not use Pinia for cross-MFE auth state

Pinia is Vue-specific. Future MFE plugins may be written in React or other frameworks.
The shell's `window.sylviaShell.httpClient` is the framework-agnostic auth contract:
- Vue MFE → use `window.sylviaShell.httpClient` directly
- React MFE → same; no framework adapter needed

Pinia is not used for auth state in this plugin.

### 5. Options API for page components (matching reference implementation)

The reference (simple-ui) uses Options API. Deviating to Composition API for identical
logic adds churn with no gain. Keep Options API for the four page components; use
Composition API only for `useApi.js`.

## Risks / Trade-offs

- **No error retry UI**: On API failure a `q-notify` is shown and the list is left as-is.
  Users can retry via the Refresh button. A dedicated error state is out of scope.
- **100-item limit is implicit**: The backend caps results at 100 with no pagination.
  If the backend later adds pagination, the UI will need a follow-up change.
- **Depends on `window.sylviaShell.httpClient` availability**: If the shell fails to
  initialize or the plugin is loaded outside the shell context, `window.sylviaShell`
  will be undefined and all API calls will throw. No graceful degradation is in scope.

## Open Questions

<!-- none -->
