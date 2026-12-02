# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.15] - 2026-12-02

### Changed
- Bumped the bundled DOMPurify from 3.4.17 to 3.4.18, which fixes a `SAFE_FOR_TEMPLATES` sanitizer bypass and drops several attribute names from its SVG tag allow-list

### Fixed
- The card loaded the map and its data with the browser's cached access token, which Home Assistant only refreshes on demand. In a tab left open for more than 30 minutes that token has expired, so opening the map dashboard sent two requests HA rejected: each was logged as "Login attempt or request with invalid authentication", and the card showed "Failed to load SVG (HTTP 401)". With a failed-login threshold configured in HA's HTTP settings, this could get the user's own IP address banned. The card now sends these requests through Home Assistant's own authenticated fetch, which refreshes an expired token first (#332)

## [0.5.14] - 2026-11-12

### Added
- Per-card network filter: `vlan_filter` (VLAN IDs) and `ssid_filter` (Wi-Fi network names) limit a map card to the clients on those networks, keeping the gateway and every switch and access point on their path so the map stays connected. The filter bar and the side panel's overview count only what the filter leaves visible. Lets you put one card per network on a dashboard. The payload now includes `node_ssids` (wireless client MAC to SSID) for this. Both can be set in the card editor as comma-separated lists, or in YAML (#321)

## [0.5.13] - 2026-11-11

### Added
- Wireless signal details in the card: selecting a wireless client shows its signal strength with a quality grade (excellent, good, fair, poor), noise, TX and RX rate, and UniFi's satisfaction score on the Stats tab. Values the controller does not report are left out. The data comes from `unifi-topology` and is now included in the payload's edges as `connection` (`null` for wired links) (#33)

### Fixed
- The SSL verification option in the setup dialog had no explanation in any language: the text existed only in `strings.json`, which custom integrations do not use. It is now in all 10 translations, and `strings.json` is gone
- Client connectivity sensors and the VLAN client lists named clients with their own name lookup (root name, then hostname), not the one the map uses. A Protect camera whose controller record repeats the model in the root name kept an entity named "G6 Pro Bullet", and other cameras were named by hostname instead of their Protect alias. Both now use `unifi-topology`'s `client_display_name`, so they match the map labels (#303)

### Changed
- Ready for the Home Assistant Marketplace, which replaces HACS from Home Assistant 2026.11. The README explains installing from the Marketplace (and from HACS on 2026.1 to 2026.10), and its manual install steps now match the release zip. The manifest declares its categories (routers and network, monitoring), the brand images ship inside the integration, and `hacs.json` declares Home Assistant 2026.1 as the minimum

## [0.5.12] - 2026-11-10

### Changed
- Node outlines on the rendered map now follow the SVG theme's own colours (from `unifi-topology` 3.3.0), so maps with a theme other than `blueprint` look slightly different

### Fixed
- Right-clicking a camera, phone, TV or other client subtype offered the device-only "Restart" action, and diagnostics counted only clients typed exactly `client`. Both now treat every client subtype as a client
- Protect cameras whose controller record repeats the model in the root `name` (reported for the G6 Pro Bullet) were still labelled with the model instead of their Protect alias. Bumped `unifi-topology` from 3.2.1 to 3.3.0, which ignores a root name equal to the model and uses the Protect name (#303). The same release fixes PoE links being drawn for every port on a PoE switch, un-named switches detaching their downstream devices, trunk ports in `auto` mode showing no tagged VLANs, uplinks missing the VLANs of downstream clients, and client types matched on name fragments (for example "Cameron's iPhone" shown as a camera)
- In a narrow dashboard column on a desktop browser (such as the masonry view), the side panel squeezed the map down to a strip about 55 px wide. The card now switches to the stacked layout based on its own width instead of the window width (#315)
- `card_mod` and other keys the card does not use itself were dropped from the card config, so card-mod styles set directly on the card had no effect. They are now kept (#315)
- Home Assistant 2026.9+ logged a deprecation warning about `device_registry.devices` being used as a mapping (and the lookup would stop working in HA 2027.9). UniFi devices are now looked up per UniFi config entry through the public registry helper (#310, #308)

### Security
- Bumped the bundled DOMPurify from 3.4.15 to 3.4.17, fixing several sanitizer bypass advisories (including one rated critical and one high)
- Forced `minimatch` to 11.x in the frontend dev toolchain (eslint, jest) to resolve a glob-pattern denial-of-service advisory; this does not affect the shipped card

## [0.5.11] - 2026-09-27

### Fixed
- Protect cameras whose UniFi device info carries a model but no name (reported for G6 Pro Bullet, G6 Turret, G6 PTZ and G180) were all labelled with their model name instead of a per-device name. Bumped `unifi-topology` from 3.2.0 to 3.2.1, which ranks the client hostname above the model string, so these cameras now show their hostname (#303)

## [0.5.10] - 2026-08-22

### Added
- The map options flow now exposes the SVG theme (including the new `blueprint` theme) and icon set (including the new UniFi-specific set) -- both existed as config keys but were never shown in the UI (#263)
- Three new isometric render options from `unifi-topology` 3.2.0, all preserving current output by default: lighting and contact shadows (`iso_lighting`, off), routing links around intervening nodes (`iso_route_around_nodes`, off), and the floor grid (`iso_show_grid`, on -- previously not switchable) (#263)

### Fixed
- Compatibility with the Home Assistant 2026.8 device registry, where a device belongs to a single config entry: the entity cache now reads `DeviceEntry.config_entry_id` instead of the deprecated `config_entries` set (removal planned for 2027.8), falling back to the set on older HA versions. The rest of the integration was audited against the 2026.8 changes and needed no other updates (#269)

## [0.5.8] - 2026-07-28

### Changed
- Bumped `unifi-topology` from 3.0.1 to 3.0.2. Restores model-name resolution for devices whose store SKU only survives as an entry's `name` after the bundled model database's store-to-firmware re-keying (e.g. `USW-Enterprise-24-PoE`), so their model names show correctly again in the map and sensors. (3.0.2 also fixes `render_device_port_overview`, which is in a markdown path this integration does not use.)

### Removed
- The "card installed" persistent notification. Its only guard against re-firing lived in memory, so it reappeared on every Home Assistant restart rather than once at install; the card auto-registers as a Lovelace resource regardless (#266)

## [0.5.7] - 2026-07-25

### Fixed
- Hovering a node now shows its friendly device name in the tooltip instead of the raw MAC address. The tooltip rendered the MAC-keyed node id without mapping it back through `node_names` (the detail panel and port modal already did); it now resolves the name, falling back to the id for unnamed nodes

## [0.5.6] - 2026-07-25

### Fixed
- Setup, reauth, and reconfigure flows now show a clear "Unexpected error" message (hinting to check the logs and try API key auth) instead of Home Assistant's generic "Unknown error occurred" when validation hits an unmapped exception. The underlying exception is now logged with a full traceback so these failures can be diagnosed (#231)
- A post-login HTTP 401/403 from the controller (login accepted but the request refused -- typically a wrong Site value, an account lacking site permission, or a 2FA-restricted account) is now surfaced as a distinct, actionable error pointing at the Site/permissions instead of a misleading "Cannot connect". At runtime this no longer triggers a credential reauth loop and backs off between retries (#231)
- Added help text to the Site field in the setup and reconfigure forms explaining it needs the internal site ID (usually `default`), not the site's display name -- which previously caused a confusing connection failure on multi-site controllers (#231)
- The WebSocket subscription now sends a result message before the first event, so the card's subscribe promise actually resolves. Previously the card could never store its unsubscribe callback, kept HTTP polling running alongside WebSocket pushes, and leaked a server-side coordinator listener per re-subscribe
- A rate-limited controller (HTTP 429) during setup validation is now reported as a connection problem instead of "invalid credentials", which misled users into retrying correct passwords against a lockout
- An unknown `svg_theme` query value on the SVG endpoint now falls back to the default theme instead of returning HTTP 500
- Unloading the last config entry now unsubscribes the entity/device registry listeners instead of leaking them until Home Assistant restarts
- Clicking a node's text label now selects the node correctly. Previously the display name was used instead of the MAC-keyed node id, so the detail panel came up empty (leftover from the pre-2.0 name-keyed payload schema)
- The context menu's "Restart device" action now targets the node's actual restart button entity from `related_entities`. Previously it mangled the linked entity id into a nonexistent entity (e.g. `device_tracker.restart`), so the restart never happened while a success toast was still shown; a node without a restart button now shows an error toast instead
- Clicking Retry while a request was still in flight could permanently wedge the card's loading state (every future load, including the 30s poll, was skipped until a page reload). Aborted requests now reset the loading flag and re-trigger the load
- VPN tunnels now render in the card. The SVG endpoint's themed re-render path (taken on every card load, since the card always sends theme parameters) was a diverged copy of the renderer pipeline that never passed `vpn_tunnels`; the duplicate has been removed and both paths now share one renderer entry point (`render_themed_svg`), which also forwards WAN info consistently
- The render cache TTL now follows the configured scan interval instead of a fixed 10 minutes, so short scan intervals actually poll the controller (previously a 1-minute interval served cached data for 9 of every 10 polls). The `unifi_network_map.refresh` service now bypasses the cache entirely; before, a manual refresh within the cache window never contacted the controller
- WebSocket subscribers now share the HTTP payload view's enrichment cache. Previously every subscriber deep-copied and re-enriched the full payload on every coordinator update, synchronously on the event loop -- N open dashboards meant N times the work per poll
- The "card installed" notification actually appears again: it was created via `hass.components`, which Home Assistant removed, so it had been silently skipped ever since
- The client list is fetched from the controller once per refresh instead of twice (the client-edges path and the stats path issued the identical request back to back)
- The VPN panel section is now localized in all 10 languages (the 6 VPN keys were missing from every non-English locale and silently fell back to English)
- Real-time map updates no longer rebuild the whole card DOM: pan/zoom position now survives every WebSocket push and payload poll, with only annotations, filters, and the detail panel refreshed in place
- Clicking a non-action area inside the context menu (title, divider) no longer permanently disarms closing it by clicking outside
- Escape now closes the entity modal and port modal, not just the context menu
- The card editor no longer fires a `config_entries/get` WebSocket request on every Home Assistant state change while the dialog is open
- Switching a card to a different config entry now clears the previous controller's map, selection, filters, and errors
- Diagnostics: healthy coordinators report `last_exception: null` instead of the string `"None"`, and the tracked-clients MAC list in options is now redacted like every other MAC in the dump
- A unique-id collision during the name-to-MAC sensor migration no longer aborts binary sensor setup

### Removed
- Roughly 1100 lines of dead code found by a full-codebase review: legacy Home Assistant compatibility fallbacks that could never execute on supported versions (the pre-2025.7 static path API, the old lovelace resources module API, and a five-strategy `StaticPathConfig` construction dance), the frontend annotation cache (invalidated before every possible hit, so it never cached anything), ~25 test-only methods on the card class with their tests retargeted at the real modules, a divergent third copy of click resolution that only tests executed, and assorted unused constants, type aliases, and parameters

### Changed
- Split the MAC-to-entity resolution and payload enrichment subsystem out of `http.py` into a dedicated `enrichment.py` module; `http.py` is now just the two HTTP views (~90 lines instead of ~870)
- Deduplicated frontend logic that had already started drifting: overlay CSS (~350 lines shipped twice), the entity-state formatting stack, payload accessors, port-label parsing, and edge-key computation each now live in one shared module
- Bumped DOMPurify from 3.4.7 to 3.4.10 (maintenance releases: Trusted Types policy handling, node-iterator template-scrubbing, and IN_PLACE sanitization fixes) and rebuilt the frontend bundle (#229, #234, #239)
- Bumped `unifi-topology` from 2.2.2 to 3.0.1 (#252). The 3.0 breaking changes (edge diff `entity_type`, `collapse_client_edges` return shape, snapshot version validation) do not affect this integration -- it uses none of those APIs. The error mapping now reads the HTTP status from the `status_code` attribute introduced on the `UnifiError` hierarchy, with the previous cause/message parsing kept as fallback. Upstream 3.0 also brings a default 30s HTTP timeout, fewer spurious diff events from wireless signal jitter, and no longer probes legacy controllers with a doomed UDM login on every fetch (reducing 429/lockout risk)

### Security
- Cleared two Dependabot advisories in the frontend build/test toolchain (transitive dev dependencies; not part of the shipped card bundle): updated `@babel/core` to 7.29.7 (CVE-2026-49356, arbitrary file read via `sourceMappingURL`) and forced `js-yaml` to 4.2.0 via an npm override (CVE-2026-53550, quadratic-complexity DoS in merge-key handling). The vulnerable `js-yaml` 3.x was pinned by the unmaintained `@istanbuljs/load-nyc-config`; the override is verified against the Jest coverage run. `npm audit` now reports 0 vulnerabilities

## [0.5.5] - 2026-06-04

### Added
- The card now appears as a suggestion under the **Community** section of the Lovelace card picker when a user selects any entity owned by the UniFi Network Map integration (HA 2026.6+). Implements the new `getEntitySuggestion` opt-in described in the [Home Assistant developer blog](https://developers.home-assistant.io/blog/2026/05/27/custom-card-suggestions/). The suggested card is pre-configured with the entity's `config_entry_id`, so it renders immediately without further setup.

## [0.5.4] - 2026-06-01

### Fixed
- Map card disappeared with "XML not well-formed" when a device or client name contained an XML-invalid control character (e.g. U+0003 from a misencoded UniFi name). Upstream fix in `unifi-topology` strips these characters before emitting SVG text (#226)

### Changed
- Bumped `unifi-topology` from 2.2.0 to 2.2.2 (XML-invalid control character stripping in `_escape_text`)
- Added contract test that locks in the `_escape_text` strip-then-escape behavior so future upstream bumps cannot silently regress the fix
- Bumped DOMPurify from 3.4.2 to 3.4.6 (security: fixes for DOM Clobbering in `IN_PLACE` mode and hardened cross-realm and Shadow DOM sanitization; this integration does not use `IN_PLACE`, so direct exploitability was unlikely, but pulling the patch is good hygiene)

## [0.5.3] - 2026-05-17

### Added
- API key authentication: optional `X-API-KEY` header auth as an alternative to username/password, using site-level API keys from UniFi OS 4.x / Network 9.x (Settings -> Control Plane -> Integrations). Avoids brute-force lockouts on coordinator re-auth and supports least-privilege deployments (#211)
- API key field added to the setup, reconfigure, and reauth flows; existing username/password configs continue to work unchanged

### Changed
- Bumped `unifi-topology` from 2.1.2 to 2.2.0 (api_key support in `Config` and request client)

## [0.5.2] - 2026-03-28

### Fixed
- Setup form cleared all fields on validation error (e.g. "invalid username or password"); URL, username, site, and SSL setting are now preserved (#166)

### Changed
- Bumped `unifi-topology` from 2.1.1 to 2.1.2: filters bogus `connect_request_ip` values (e.g. `127.0.0.1`) so the map no longer shows loopback as the public IP under CGNAT (#157)
- Expanded contract tests from 2 to 18, covering all payload fields, WAN info, and public IP filtering

## [0.5.1] - 2026-03-26

### Fixed
- Model name shown as "Dream Machine Pro Max" for UniFi Express 7 and other newer devices where the controller misreports `model_name` (#156)
- Reduced log noise: "missing LLDP info; using uplink fallback" downgraded from WARNING to DEBUG for offline devices (#161)

### Changed
- Bumped `unifi-topology` from 2.0.0 to 2.1.1
- Model name resolution now prefers the upstream curated lookup table over the controller's `model_name` field; controller value is used as fallback for unknown model codes
- WAN info included in diagnostics output for debugging CGNAT/public IP issues

## [0.5.0] - 2026-03-25

### Added
- WAN label now shows the actual public IP under CGNAT, using the controller's `connect_request_ip` field (#157)

### Fixed
- Devices with duplicate names (e.g. two "USW-Lite-8-PoE" switches) collapsed into a single node on the map (#149)

### Changed
- **Breaking: payload schema 2.0** -- the WebSocket/HTTP payload now uses MAC addresses as keys instead of device names. Custom automations or templates that parse the raw payload will need updating.
- Bumped `unifi-topology` from 1.3.2 to 2.0.0 (MAC-based node identification)
- SVG `data-node-id` attributes now contain MAC addresses instead of device names. Custom CSS or JS targeting `[data-node-id="Device Name"]` must switch to MAC selectors.
- Payload fields `device_macs` and `client_macs` removed; replaced by `node_names` (MAC to display name mapping)
- Frontend function `resolveNodeName` renamed to `resolveNodeId`
- Frontend types `ContextMenuState.nodeName` and `PortModalState.nodeName` renamed to `nodeId`

## [0.4.0] - 2026-03-21
This release is primarly focused on quality improvements and bug fixes.

### Added
- VPN tunnel support: VPN connections shown as edges in the topology map, with a visibility toggle in integration options
- Reauthentication flow: when controller credentials expire, HA prompts to re-enter them without full reconfiguration
- Reconfiguration flow: update controller URL or credentials without removing and re-adding the integration

### Changed
- Model name resolution now uses upstream `lookup_model_name()` from `unifi-topology`, covering firmware platform codes and store SKUs in addition to the built-in fallback table
- Bumped `unifi-topology` from 1.0.4 to 1.3.2
- Switched from `unifi-network-maps` to `unifi-topology`; `unifi-controller-api` is no longer a separate dependency
- Config entry migration: device sensors now use MAC-address-based unique IDs; existing entries migrate automatically
- Entity metadata aligned to HA quality standards: entity categories (DIAGNOSTIC), device classes (CONNECTIVITY), translated entity names, icons, and exception messages
- `PARALLEL_UPDATES = 1` on all entity platforms
- Code aligned to HA Core conventions: 79-character line length, expanded ruff rule set, pyright strict mode
- Test infrastructure rewritten with `pytest-homeassistant-custom-component`: 521 tests, 96.81% coverage enforced at 95%

## [0.3.5] - 2026-02-24
### Fixed
- UXG-series devices (UXG-Pro, UXG-Max/UXGB) misclassified as "other" instead of gateway (#50)

### Changed
- Bumped unifi-network-maps from 1.6.3 to 1.6.4
- Added UXG-Max/UXGB to model name fallback mapping

## [0.3.3] - 2026-02-14
### Fixed
- UX7 AP still misclassified as gateway after v1.6.2 fix (upstream: in_gateway_mode field was dropped during Device normalization)

### Changed
- Bumped unifi-network-maps from 1.6.2 to 1.6.3

## [0.3.2] - 2026-02-11
### Added
- Pre-commit hook to validate requirements.txt stays in sync with manifest.json

### Fixed
- "Only UniFi devices" filter isn’t applied to clients (only_unifi not passed to build_client_edges)

## [0.3.1] - 2026-02-11
### Added
- Nordic translations (sv, nb, da, fi, is)

### Changed
- Bumped unifi-network-maps from 1.5.3 to 1.6.2
- Migrated all imports to upstream public API (sub-package exports)
- Removed legacy fetch_networks fallback for older library versions

### Fixed
- UX7 in AP mode misclassified as gateway instead of AP (upstream fix in 1.6.2)

## [0.3.0] - 2026-02-08
Release 0.3.0 upgrades to unifi-network-maps 1.5.3, bringing extended device type icons, built-in theme selection, WAN upstream visualization, and configurable WAN settings (custom ISP labels, speeds, WAN2 toggle).

### Added
- Extended device type icons: camera, TV, phone, printer, NAS, speaker, game console, IoT, client cluster
- SVG theme selection dropdown with 6 built-in themes: unifi, unifi-dark, minimal, minimal-dark, classic, classic-dark
- Icon set selection dropdown: modern (default), isometric
- WAN upstream visualization showing globe icon with link speeds, ISP info, and IP addresses
- WAN upstream configuration: toggle visibility, custom ISP names and speeds for WAN1/WAN2, WAN2 auto/enabled/disabled control
- Dynamic card background color matching the active SVG theme
- UCG Fiber (UDMA6A8) added to model name fallback mapping
- Translations for all new options in all 5 languages (en, de, es, fr, nl)

### Changed
- Upgraded unifi-network-maps from 1.4.15 to 1.5.3
- Client device subtypes now grouped under "Clients" filter button
- Default icon set changed to "modern"
- Card forwards svg_theme and icon_set selection to the backend renderer
- Cache-busting version query added to frontend JS resource URL

### Fixed
- Edge tooltips disappearing after tab switch, node click, or back navigation
- PoE bolt icons not hidden when their edge is filtered out
- Filter buttons appearing for device types with zero devices
- Device type breakdown miscounting client subtypes as "other"
- Card editor dropdowns for svg_theme and icon_set not working
- Theme loading failure in Docker-based Home Assistant environments
- Map view resetting pan/zoom when switching detail panel tabs
- WAN upstream not rendered when card requests a specific theme or icon set
- WAN upstream box clipped in isometric view (upstream fix in 1.5.3)
- Blocking file I/O warning when reading manifest version inside the event loop

## [0.2.0] - 2026-02-01
Release 0.2.0 expands the integration with new Home Assistant entities and automations: per-device binary sensors (gateway/switch/AP), client connectivity and VLAN client-count sensors, plus ready-to-use blueprints for common alerts (offline/online, AP overload, VLAN threshold). It also improves the underlying unifi-network-maps dependency and UI, with better related-entity discovery, more reliable VLAN reporting, and multiple rendering/visual fixes.

### Added
- Create binary_sensor entities for each UniFi network device (gateway, switch, AP)   
- Client Connectivity Sensors
- VLAN Client Count Sensors
- Blueprints for four common automation use cases, including:
  - Device Offline Alert: notify when a UniFi device goes offline (with optional delay).
  - Device Online Alert: notify when a UniFi device comes back online.
  - AP Overload Alert: notify when an access point exceeds a client threshold.
  - VLAN Client Alert: notify when a VLAN client count exceeds a threshold.
  Docs: [docs/BLUEPRINTS.md](docs/BLUEPRINTS.md)
- Improved navigation on modals and detail panels

### Changed
- Bumped unifi-network-maps to 1.4.15
- Improved related entity discovery
- Improved reliability of vlan reporting
- Bumped unifi-network-maps to 1.4.14
- Improved displaying of model names for UniFi devices

### Fixed
- Rendering of related entities
- Lots of visual improvements, esp. in the modal and detail panel
- Improved unit test coverage

## [0.1.11] - 2026-01-31
Lots of internal refactoring and cleanup. This release is mostly about performance improvements and stability improvements.
The upcoming 0.2 release will have some major new features.

### Added
- Cache entity registry index; rebuild only on entity changes
- SVG Annotation Caching
- Payload Caching with Configurable TTL
- Config entry data format validation

### Changed
- Implemented structured logging for debugging
- Standardized exception handling patterns across the codebase

## [0.1.10] - 2026-01-27
### Added
- Added to Hacs/default, w00p w00p!
- Warn users to hard-refresh when the custom lovelace card isn't listed after installation
- Improvement of listing related entities for a node/client
- (Configurable) 30s timeout for UniFi API calls to avoid hangs
- Added request IDs for SVG and payload fetches so stale responses can’t overwrite fresh data if concurrent fetches resolve out of order

### Changed
- SSL verification checkbox is unchecked by default, UniFi controllers ship with self-signed certificates that would cause connection failures if verification is    
  enabled
- Switched the default theme from "dark" to "UniFi"
- Logging at the info level is reduced
- When adding the custom card to Lovelace, the first known site is selected by default
- Reverted the (login) backoff to a proper exponential sequence (current delay, then double for next retry)
- Update filter buttons incrementally instead of full rebuild
- Addressed shallow payload copy by switching to deepcopy for payloads in both HTTP and WebSocket paths to prevent mutation of nested structures

### Fixed
- Possible race condition in Lovelace resource retry
- Prevent stale WebSocket subscriptions on config changes

## [0.1.9] - 2026-01-26
### Added
- Diagnostics timestamp added to show data freshness
- Diagnostics now includes an anonymized clients list
- Picture added to custom card preview in Lovelace card picker
- Dropped redundant and confusing wireless field, as Wireless clients is more accurate

### Changed
- Tooltip boundary detection: Prevent off-screen tooltips

### Fixed
- regression caused by safe path handling in unifi-network-maps 1.4.13

## [0.1.8] - 2026-01-25
### Added
- Filter by device type: Show only APs, only clients, etc.
- Translations (French, German, Spanish and Dutch)

### Changed
- Implemented websockets
- Less logging at Info level, enable debug level for more details
- For AP, the number of wireless clients is always shown, regardless of the config option for map
- Bumped unifi-network-maps to version 1.4.13

### Fixed
- Labels in lovelace editor not showing up
- PoE icons weren't removed when links are hidden by filtering
- Duplicate tooltips on nodes removed

## [0.1.7] - 2026-01-24
### Added
- An "unifi" theme (both light as dark mode)
- Port utilization: Show which ports are in use on switches
- VLAN visualization: Color-code nodes/edges by VLAN membership
- Copy-to-clipboard for MAC/IP: One-click copy in detail panel

### Fixed
- Selecting nodes and contextual menu regressions
- Subpixel rendering issues in browsers, resulting in blurry/pixelated SVG
- Issue with refresh overlay causing flickering
- Ip addresses not being displayed

## [0.1.6] - 2026-01-23
### Added
- Show spinner during payload fetches with retry button

### Fixed
- fixed regression on node selection and context menu

## [0.1.5] - 2026-01-21
### Changed
- Bump unifi-network-maps to 1.4.12

### Fixed 
- only show unifi devices when config option is enabled

## [0.1.4] - 2026-01-20
### Added
- Implemented mobile friendly touch gestures

### Fixed
- Race condition fix in Lovelace retry (atomic counter increment)

### Changed
- Refactored the lovelace card into different modules for improved maintainability

## [0.1.3] - 2026-01-19
### Added
- Custom entity modal with related entities overview.
- Edge hover tooltip showing connection details.
- Context menu with right-click actions

### Changed
- Improved Home Assistant artifacts (device registration, entry title, scan interval).
- Added auth backoff logging and tightened frontend types.
- Bump unifi-network-maps to 1.4.11
- Selected node only highlights the shapes, not labels

## [0.1.2] - 2026-01-18
### Added
- Visual feedback for selected nodes in SVG (blue glow highlight effect).
- HACS release zip automation (versioned filename + release asset builder).
- Expanded test coverage for API, config flow, and Lovelace resource registration.

### Changed
- Extracted CSS styles to `CARD_STYLES` constant (reduced `_ensureStyles()` from 164 to 9 lines).
- Harden card rendering. Replaced `innerHTML` for user-controlled content with DOMPurify.
- Refactoring on core functions to improve testability. 
- Ignore release zip artifacts under `dist/*.zip`.

### Fixed
- Auth/backoff handling: Avoid rapid re-auth attempts when UniFi returns 401/429.
- Log registration failures: If Lovelace auto-registration fails, log a clear error with next steps.

## [0.1.1] - 2026-01-17
- Validate GitHub workflows and HACS checks.

## [0.1.0] - 2026-01-17
- Initial public release.

[Unreleased]: https://github.com/merlijntishauser/unifi-network-maps-ha/compare/v0.5.15...HEAD
[0.5.15]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.15
[0.5.14]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.14
[0.5.13]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.13
[0.5.12]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.12
[0.5.11]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.11
[0.5.10]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.10
[0.5.8]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.8
[0.5.7]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.7
[0.5.6]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.6
[0.5.5]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.5
[0.5.4]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.4
[0.5.3]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.3
[0.5.2]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.2
[0.5.1]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.1
[0.5.0]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.5.0
[0.4.0]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.4.0
[0.3.5]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.3.5
[0.3.4]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.3.4
[0.3.3]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.3.3
[0.3.2]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.3.2
[0.3.1]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.3.1
[0.3.0]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.3.0
[0.2.0]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.2.0
[0.1.11]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.11
[0.1.10]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.10
[0.1.9]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.9
[0.1.8]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.8
[0.1.7]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.7
[0.1.6]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.6
[0.1.5]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.5
[0.1.4]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.4
[0.1.3]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.3
[0.1.2]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.2
[0.1.1]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.1
[0.1.0]: https://github.com/merlijntishauser/unifi-network-maps-ha/releases/tag/v0.1.0
