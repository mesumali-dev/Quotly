import { type SchemaTypeDefinition } from 'sanity'

import {blockContentType} from './blockContentType'
import {categoryType} from './categoryType'
import {postType} from './postType'
import {authorType} from './authorType'
import connectorKey from './schemas/plugin/connectorKey'
import pluginActivity from './schemas/plugin/pluginActivity'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [blockContentType, categoryType, postType, authorType, connectorKey, pluginActivity],
}
