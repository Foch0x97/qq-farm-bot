export const settingsTabs = {
  general: [
    { key: 'account', label: '账号管理', icon: 'i-carbon-user-profile' },
    { key: 'system', label: '系统设置', icon: 'i-carbon-settings' },
  ],
  configuration: [
    { key: 'strategy', label: '策略设置', icon: 'i-carbon-settings-adjust' },
    { key: 'automation', label: '自动控制', icon: 'i-carbon-settings-adjust' },
  ],
} as const

export type SettingsSection = keyof typeof settingsTabs

export function resolveSettingsTab(section: SettingsSection, query: unknown, stored: string | null) {
  const tabs = settingsTabs[section]
  return (tabs.find(tab => tab.key === query) ?? tabs.find(tab => tab.key === stored) ?? tabs[0]).key
}

export function legacyConfigurationRoute(name: unknown, tab: unknown) {
  if (!settingsTabs.configuration.some(item => item.key === tab))
    return undefined
  if (name === 'Settings')
    return 'Configuration'
  if (name === 'ranch-Settings')
    return 'ranch-Configuration'
  return undefined
}
