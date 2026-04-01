import { RootLayout, handleServerFunctions } from '@payloadcms/next/layouts'
import { Metadata } from 'next'
import config from '@/payload.config'
import React from 'react'
import { importMap } from './admin/importMap.js'

export const metadata: Metadata = {
  title: 'Promptify Admin',
  description: 'Gerenciamento de prompts e conteúdo.',
}

type Args = {
  children: React.ReactNode
}

const Layout = ({ children }: Args) => (
  // @ts-expect-error - Payload 3.x internal type mismatch in v3.80
  <RootLayout config={config} importMap={importMap} serverFunction={handleServerFunctions}>
    {children}
  </RootLayout>
)

export default Layout
