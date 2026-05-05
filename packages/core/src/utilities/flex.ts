/**
 * Flex utilities for SagaraUI
 * 
 * Supports: sg-items-center, sg-justify-center, sg-justify-between
 */

import { UtilityDefinition } from '../types'

export const flexUtilities: Record<string, UtilityDefinition> = {
  'sg-items-center': {
    'align-items': 'center',
  },
  'sg-justify-center': {
    'justify-content': 'center',
  },
  'sg-justify-between': {
    'justify-content': 'space-between',
  },
}
