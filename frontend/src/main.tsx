import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import { DependencyContainerProvider } from '@moln/react-ioc'
import { App } from '@zfegg/admin-layout'
import container from './container'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DependencyContainerProvider container={container}>
      <ConfigProvider
        theme={{
          token: {
            borderRadius: 4,
          },
        }}
      >
        <App />
      </ConfigProvider>
    </DependencyContainerProvider>
  </StrictMode>,
)
