import mergeWith from 'lodash/mergeWith'
import type { DependencyConfigInterface } from '@moln/dependency-container'
import { ConfigProvider as AdminApp, CONFIG_KEY as applicationConfigKey, configMerge } from '@zfegg/admin-layout'
import type { IConfigProvider } from '@zfegg/admin-layout'
import { ConfigProvider as AdminAdmin } from '@zfegg/admin-admin'
import BookConfigProvider from '@/modules/book/config-provider'
import '@zfegg/admin-layout/dist/admin-layout.css'
import '@zfegg/admin-admin/dist/admin-admin.css'

const moduleConfigs: object[] = [
  AdminApp,
  AdminAdmin,
  BookConfigProvider,
  {
    [applicationConfigKey]: {
      avatarDropdownProps: {
        git: {
          tag: GIT_BRANCH,
          hash: GIT_HASH,
        },
      },
    } as IConfigProvider,
  },
]
const configs: Record<string, unknown> & { dependencies?: DependencyConfigInterface } = {
}

moduleConfigs.forEach((config) => {
  mergeWith(configs, config, configMerge)
})

export default configs
