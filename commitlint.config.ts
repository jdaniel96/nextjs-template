import { RuleConfigSeverity, type UserConfig } from '@commitlint/types'

const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'subject-case': [RuleConfigSeverity.Error, 'never', ['upper-case']],
  },
  parserPreset: 'conventional-changelog-atom',
  formatter: '@commitlint/format',
}

export default config
