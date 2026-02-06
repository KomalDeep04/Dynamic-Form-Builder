import type { Condition } from '../schema/types'
import type { FormValues } from '../hooks/useFormState'

export function shouldRenderField(
  condition: Condition | undefined,
  values: FormValues
): boolean {
  if (!condition) {
    return true
  }

  const fieldValue = values[condition.field]

  if (fieldValue === undefined) {
    return false
  }

  return fieldValue === condition.equals
}
