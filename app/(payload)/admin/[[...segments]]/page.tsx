import { RootPage, generatePageMetadata as payloadGenerateMetadata } from '@payloadcms/next/views'
import config from '@/payload.config'
import { Metadata } from 'next'
import { importMap } from '../importMap.js'

type Args = {
  params: Promise<{
    segments: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { params, searchParams } = args
  return payloadGenerateMetadata({ config, params, searchParams })
}

const Page = async (args: Args) => {
  const { params, searchParams } = args
  return RootPage({ config, importMap, params, searchParams })
}

export default Page
