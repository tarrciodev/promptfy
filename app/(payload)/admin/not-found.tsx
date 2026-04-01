import { NotFoundPage } from '@payloadcms/next/views'
import config from '@/payload.config'
import { importMap } from './importMap.js'

const NotFound = async ({ params, searchParams }: any) => {
  return NotFoundPage({ config, importMap, params, searchParams })
}

export default NotFound
