import type { DependencyContainerInterface } from '@moln/dependency-container'
import Axios from 'axios'
import qs from 'qs'
import { Resources } from '@moln/data-source'
import { AjvSchemaList } from '@moln/data-source/schema/AjvSchema'
import Ajv from 'ajv'
import addFormats from 'ajv-formats'

export default function serviceProvider(container: DependencyContainerInterface) {
  container.register('request', () => {
    return Axios.create({
      baseURL: '/api',
      timeout: 5000,
      headers: { 'x-requested-with': 'XMLHttpRequest' },
      paramsSerializer: {
        serialize: (params) => {
          return qs.stringify(params, { skipNulls: true })
        },
      },
    })
  })
  container.register(AjvSchemaList, () => {
    const ajv = new Ajv({
      strict: false,
      useDefaults: true,
      coerceTypes: true,
    })

    addFormats(ajv)

    return new AjvSchemaList(ajv)
  })
  container.register(Resources, (container) => new Resources(container.get('request'), container.get(AjvSchemaList)))
}
