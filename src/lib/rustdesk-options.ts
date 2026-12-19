// Shared RustDesk client option definitions, used by both Strategies and Custom Clients pages.

export type OptionType = 'toggle' | 'select' | 'text'

export interface OptionDef {
  key: string
  type: OptionType
  choices?: string[]
  defaultVal?: string // default value for toggle: 'Y' or 'N'
  // A strategy push only writes the client's Config::options. Options the
  // client reads from its built-in, local or display settings instead take
  // effect only when built into a custom client, so strategies leave them out.
  // So do the options a 1.5.3+ client drops from a strategy push
  // (BLOCKED_CONFIG_OPTIONS in rustdesk src/hbbs_http/sync.rs).
  customOnly?: boolean
}

export interface OptionSection {
  titleKey: string
  options: OptionDef[]
  customOnly?: boolean // every option in the section is customOnly
}

// Defaults follow RustDesk client option2bool() logic:
//   enable-* -> default Y    allow-* -> default N
//   hide-*   -> default N    disable-* -> default N
// except where noted.
const Y = 'Y'
const N = 'N'

// Sections shared by the strategy and custom client pages; strategies show
// only the options that are not customOnly (STRATEGY_SECTIONS below).
const SHARED_SECTIONS: OptionSection[] = [
  {
    titleKey: 'strategies.section_access_control',
    options: [
      { key: 'enable-keyboard', type: 'toggle', defaultVal: Y },
      { key: 'enable-clipboard', type: 'toggle', defaultVal: Y },
      { key: 'enable-file-transfer', type: 'toggle', defaultVal: Y },
      { key: 'enable-file-copy-paste', type: 'toggle', defaultVal: Y, customOnly: true },
      { key: 'enable-camera', type: 'toggle', defaultVal: Y },
      { key: 'enable-terminal', type: 'toggle', defaultVal: Y },
      { key: 'enable-remote-printer', type: 'toggle', defaultVal: Y },
      { key: 'enable-audio', type: 'toggle', defaultVal: Y },
      { key: 'enable-tunnel', type: 'toggle', defaultVal: Y },
      { key: 'enable-remote-restart', type: 'toggle', defaultVal: Y },
      { key: 'enable-record-session', type: 'toggle', defaultVal: Y },
      { key: 'enable-block-input', type: 'toggle', defaultVal: Y },
      { key: 'enable-privacy-mode', type: 'toggle', defaultVal: Y },
    ],
  },
  {
    titleKey: 'strategies.section_security',
    options: [
      { key: 'access-mode', type: 'select', choices: ['custom', 'full', 'view'] },
      { key: 'approve-mode', type: 'select', choices: ['password', 'click', 'password-click'] },
      {
        key: 'verification-method',
        type: 'select',
        choices: ['use-temporary-password', 'use-permanent-password', 'use-both-passwords'],
      },
      { key: 'temporary-password-length', type: 'text' },
      { key: 'whitelist', type: 'text' },
      // 1.5.0+: comma-separated peer ids, * and ? wildcards
      { key: 'id-whitelist', type: 'text' },
      { key: 'allow-remote-config-modification', type: 'toggle', defaultVal: N },
      {
        key: 'enable-perm-change-in-accept-window',
        type: 'toggle',
        defaultVal: Y,
        customOnly: true,
      },
      { key: 'allow-scope-violation-close', type: 'toggle', defaultVal: N },
      { key: 'allow-scope-violation-alarm', type: 'toggle', defaultVal: N },
      // A 1.5.3+ client drops these from a strategy push
      { key: 'enable-trusted-devices', type: 'toggle', defaultVal: Y, customOnly: true },
      { key: 'trusted-device-expiration-days', type: 'text', customOnly: true }, // 1.5.3+
    ],
  },
  {
    titleKey: 'strategies.section_network',
    options: [
      // Server endpoints and transport security: a 1.5.3+ client drops
      // these from a strategy push, so only a custom client sets them.
      { key: 'custom-rendezvous-server', type: 'text', customOnly: true },
      { key: 'api-server', type: 'text', customOnly: true },
      { key: 'relay-server', type: 'text', customOnly: true },
      { key: 'key', type: 'text', customOnly: true },
      { key: 'ice-servers', type: 'text', customOnly: true },
      { key: 'enable-lan-discovery', type: 'toggle', defaultVal: Y },
      { key: 'direct-server', type: 'toggle', defaultVal: N },
      { key: 'direct-access-port', type: 'text' },
      { key: 'disable-udp', type: 'toggle', defaultVal: N },
      { key: 'allow-websocket', type: 'toggle', defaultVal: N, customOnly: true },
      // 1.5.1+: the port of a WebSocket proxy in front of hbbs/hbbr
      { key: 'websocket-port', type: 'text', customOnly: true },
      { key: 'allow-insecure-tls-fallback', type: 'toggle', defaultVal: N, customOnly: true },
      { key: 'use-raw-tcp-for-api', type: 'toggle', defaultVal: N, customOnly: true },
      // 1.5.0+
      { key: 'allow-kcp-congestion-control', type: 'toggle', defaultVal: N },
      { key: 'allow-webrtc-congestion-control', type: 'toggle', defaultVal: N },
    ],
  },
  {
    titleKey: 'strategies.section_connection',
    options: [
      { key: 'allow-auto-disconnect', type: 'toggle', defaultVal: N },
      { key: 'auto-disconnect-timeout', type: 'text' },
      { key: 'allow-only-conn-window-open', type: 'toggle', defaultVal: N },
      { key: 'allow-auto-record-incoming', type: 'toggle', defaultVal: N },
      // 1.5.0+: absolute path, used by the Windows service. A 1.5.3+ client
      // drops it from a strategy push.
      { key: 'windows-service-video-save-directory', type: 'text', customOnly: true },
      { key: 'enable-abr', type: 'toggle', defaultVal: Y },
      { key: 'allow-remove-wallpaper', type: 'toggle', defaultVal: N },
      { key: 'allow-always-software-render', type: 'toggle', defaultVal: N },
      // Removed in 1.5.0; still applies to 1.4.9 and older clients
      { key: 'allow-linux-headless', type: 'toggle', defaultVal: N },
      { key: 'enable-hwcodec', type: 'toggle', defaultVal: Y },
      { key: 'enable-directx-capture', type: 'toggle', defaultVal: Y },
      { key: 'keep-awake-during-incoming-sessions', type: 'toggle', defaultVal: N },
      // 1.5.4+: Linux DRM screen capture
      { key: 'allow-drm-capture', type: 'toggle', defaultVal: N },
      {
        key: 'keep-awake-during-outgoing-sessions',
        type: 'toggle',
        defaultVal: N,
        customOnly: true,
      },
    ],
  },
  {
    titleKey: 'strategies.section_presets',
    // A 1.5.3+ client drops every preset from a strategy push
    customOnly: true,
    options: [
      { key: 'preset-address-book-name', type: 'text' },
      { key: 'preset-address-book-tag', type: 'text' },
      { key: 'preset-address-book-alias', type: 'text' },
      { key: 'preset-address-book-password', type: 'text' },
      { key: 'preset-address-book-note', type: 'text' },
      { key: 'preset-device-username', type: 'text' },
      { key: 'preset-device-name', type: 'text' },
    ],
  },
  {
    titleKey: 'strategies.section_proxy',
    // Parsed into the proxy setting by the custom client loader only
    customOnly: true,
    options: [
      { key: 'proxy-url', type: 'text' },
      { key: 'proxy-username', type: 'text' },
      { key: 'proxy-password', type: 'text' },
    ],
  },
  {
    titleKey: 'strategies.section_ui',
    customOnly: true,
    options: [
      { key: 'hide-security-settings', type: 'toggle', defaultVal: N },
      { key: 'hide-network-settings', type: 'toggle', defaultVal: N },
      { key: 'hide-server-settings', type: 'toggle', defaultVal: N },
      { key: 'hide-proxy-settings', type: 'toggle', defaultVal: N },
      { key: 'hide-remote-printer-settings', type: 'toggle', defaultVal: N },
      { key: 'hide-websocket-settings', type: 'toggle', defaultVal: N },
      { key: 'hide-stop-service', type: 'toggle', defaultVal: N },
      // 1.5.0+
      { key: 'hide-general-settings', type: 'toggle', defaultVal: N },
      { key: 'hide-elevate-button-in-accept-window', type: 'toggle', defaultVal: N },
      // 1.5.4+
      { key: 'hide-account-password-login', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-os-password', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-send-clipboard-keystrokes', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-view-camera', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-terminal', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-tcp-tunneling', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-switch-sides', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-screenshot', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-voice-call', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-display-settings', type: 'toggle', defaultVal: N },
      { key: 'hide-toolbar-keyboard-settings', type: 'toggle', defaultVal: N },
      // 1.5.5+
      { key: 'hide-view-camera-menu', type: 'toggle', defaultVal: N },
      { key: 'hide-terminal-menu', type: 'toggle', defaultVal: N },
      { key: 'hide-tcp-tunneling-menu', type: 'toggle', defaultVal: N },
    ],
  },
  {
    titleKey: 'strategies.section_builtin',
    customOnly: true,
    options: [
      { key: 'preset-device-group-name', type: 'text' },
      { key: 'preset-user-name', type: 'text' },
      { key: 'preset-strategy-name', type: 'text' },
      { key: 'default-connect-password', type: 'text' },
      { key: 'disable-change-permanent-password', type: 'toggle', defaultVal: N },
      { key: 'disable-change-id', type: 'toggle', defaultVal: N },
      { key: 'disable-unlock-pin', type: 'toggle', defaultVal: N },
      { key: 'one-way-clipboard-redirection', type: 'toggle', defaultVal: N },
      { key: 'one-way-file-transfer', type: 'toggle', defaultVal: N },
      { key: 'display-name', type: 'text' },
      { key: 'avatar', type: 'text' },
      { key: 'remove-preset-password-warning', type: 'toggle', defaultVal: N },
      // 1.5.4+: Quit button text of an incoming-only client
      { key: 'quit-button-text', type: 'text' },
    ],
  },
  {
    titleKey: 'strategies.section_other',
    options: [
      { key: 'allow-numeric-one-time-password', type: 'toggle', defaultVal: N },
      { key: 'allow-auto-update', type: 'toggle', defaultVal: N },
      // 1.5.4+: seconds, 15-300, default 15. The console shows a device as
      // online for 90s after its last heartbeat, so keep this under 90.
      { key: 'api-idle-heartbeat-interval-seconds', type: 'text' },
      {
        key: 'allow-command-line-settings-when-settings-disabled',
        type: 'toggle',
        defaultVal: N,
        customOnly: true,
      },
      { key: 'allow-deep-link-password', type: 'toggle', defaultVal: N, customOnly: true },
      { key: 'allow-deep-link-server-settings', type: 'toggle', defaultVal: N, customOnly: true },
    ],
  },
]

// Additional sections for Custom Client that are not in strategies
export const CUSTOM_CLIENT_EXTRA_SECTIONS: OptionSection[] = [
  {
    titleKey: 'custom_clients.section_display',
    // Key names as the client spells them: some use underscores
    options: [
      { key: 'view_only', type: 'toggle', defaultVal: N },
      { key: 'show_remote_cursor', type: 'toggle', defaultVal: N },
      { key: 'show_monitors_toolbar', type: 'toggle', defaultVal: N },
      { key: 'collapse_toolbar', type: 'toggle', defaultVal: N },
      { key: 'show_quality_monitor', type: 'toggle', defaultVal: N },
      { key: 'follow_remote_cursor', type: 'toggle', defaultVal: N },
      { key: 'follow_remote_window', type: 'toggle', defaultVal: N },
      {
        key: 'view_style',
        type: 'select',
        choices: ['original', 'adaptive'],
      },
      {
        key: 'image_quality',
        type: 'select',
        choices: ['best', 'balanced', 'low', 'custom'],
      },
      { key: 'custom_image_quality', type: 'text' },
      { key: 'custom-fps', type: 'text' },
      {
        key: 'codec-preference',
        type: 'select',
        choices: ['auto', 'vp8', 'vp9', 'av1', 'h264', 'h265'],
      },
      {
        key: 'scroll_style',
        type: 'select',
        choices: ['scrollauto', 'scrollbar', 'scrolledge'],
      },
      { key: 'disable_audio', type: 'toggle', defaultVal: N },
      { key: 'disable_clipboard', type: 'toggle', defaultVal: N },
      { key: 'lock_after_session_end', type: 'toggle', defaultVal: N },
      { key: 'privacy_mode', type: 'toggle', defaultVal: N },
      { key: 'reverse_mouse_wheel', type: 'toggle', defaultVal: N },
      { key: 'swap-left-right-mouse', type: 'toggle', defaultVal: N },
      { key: 'zoom-cursor', type: 'toggle', defaultVal: N },
      { key: 'i444', type: 'toggle', defaultVal: N },
    ],
  },
  {
    titleKey: 'custom_clients.section_local',
    options: [
      { key: 'theme', type: 'select', choices: ['dark', 'light', 'system'] },
      { key: 'lang', type: 'text' },
      { key: 'allow-auto-record-outgoing', type: 'toggle', defaultVal: N },
      { key: 'hide-recording-button', type: 'toggle', defaultVal: N }, // 1.5.0+
      { key: 'video-save-directory', type: 'text' },
      { key: 'enable-confirm-closing-tabs', type: 'toggle', defaultVal: Y },
      { key: 'enable-open-new-connections-in-tabs', type: 'toggle', defaultVal: Y },
      {
        key: 'peer-card-ui-type',
        type: 'select',
        choices: ['0', '1', '2'],
      },
      {
        key: 'peer-sorting',
        type: 'select',
        choices: ['Remote ID', 'Remote Host', 'Username'],
      },
      { key: 'sync-ab-with-recent-sessions', type: 'toggle', defaultVal: N },
      { key: 'filter-ab-by-intersection', type: 'toggle', defaultVal: N },
      // UDP/IPv6 punch and WebRTC default to N against a self-hosted server
      { key: 'enable-udp-punch', type: 'toggle', defaultVal: N },
      { key: 'enable-ipv6-punch', type: 'toggle', defaultVal: N },
      // 1.5.0+
      { key: 'enable-tcp-punch', type: 'toggle', defaultVal: Y },
      { key: 'enable-webrtc', type: 'toggle', defaultVal: N },
      { key: 'relay-fallback-delay', type: 'text' }, // seconds, default 2.5
      { key: 'enable-port-forward-mux', type: 'toggle', defaultVal: Y },
      { key: 'allow-sync-clipboard-between-sessions', type: 'toggle', defaultVal: N },
      // unset = ask before the remote terminal writes the clipboard (OSC 52)
      { key: 'allow-terminal-clipboard-write', type: 'toggle' },
      // 1.5.4+: Windows controller forwards Unicode (Auto-Type) input
      { key: 'allow-unicode-input', type: 'toggle', defaultVal: N },
      // 1.5.5+
      {
        key: 'allow-close-other-connections-on-remote-desktop-window-close',
        type: 'toggle',
        defaultVal: N,
      },
    ],
  },
  {
    titleKey: 'custom_clients.section_android',
    options: [
      { key: 'disable-floating-window', type: 'toggle', defaultVal: N },
      { key: 'floating-window-size', type: 'text' },
      { key: 'floating-window-untouchable', type: 'toggle', defaultVal: N },
      { key: 'floating-window-transparency', type: 'text' },
      { key: 'floating-window-svg', type: 'text' },
      {
        key: 'keep-screen-on',
        type: 'select',
        choices: ['never', 'during-controlled', 'service-on'],
      },
      { key: 'enable-android-software-encoding-half-scale', type: 'toggle', defaultVal: Y },
    ],
  },
]

export const STRATEGY_SECTIONS: OptionSection[] = SHARED_SECTIONS.filter(
  (section) => !section.customOnly,
)
  .map((section) => ({ ...section, options: section.options.filter((opt) => !opt.customOnly) }))
  .filter((section) => section.options.length > 0)

// All sections combined for custom client
export const ALL_CUSTOM_CLIENT_SECTIONS: OptionSection[] = [
  ...SHARED_SECTIONS,
  ...CUSTOM_CLIENT_EXTRA_SECTIONS,
]

// Build default config from toggle options
export function getDefaultConfig(sections: OptionSection[]): Record<string, string> {
  const defaults: Record<string, string> = {}
  for (const section of sections) {
    for (const opt of section.options) {
      if (opt.type === 'toggle' && opt.defaultVal) {
        defaults[opt.key] = opt.defaultVal
      }
    }
  }
  return defaults
}

// Keys the console used to save under a name the client does not read.
// Loading a saved config renames them, so the next save fixes it.
const RENAMED_KEYS: Record<string, string> = {
  'verify-method': 'verification-method',
}

export function configToState(
  config: Record<string, string> | undefined,
  sections: OptionSection[],
): Record<string, string> {
  const state = getDefaultConfig(sections)
  const saved = config || {}
  for (const [k, v] of Object.entries(saved)) {
    const renamed = RENAMED_KEYS[k]
    if (renamed === undefined) state[k] = v
    else if (!(renamed in saved)) state[renamed] = v
  }
  return state
}

export function stateToConfig(state: Record<string, string>): Record<string, string> {
  const result: Record<string, string> = {}
  for (const [k, v] of Object.entries(state)) {
    if (v !== '') result[k] = v
  }
  return result
}
