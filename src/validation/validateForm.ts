import type { FormSchema } from '../schema/types'
import type { FormValues } from '../hooks/useFormState'
import type { ValidationErrors } from './types'

export function validateForm(
  schema: FormSchema,
  values: FormValues
): ValidationErrors {
  const errors: ValidationErrors = {}

  for (const field of schema.fields) {
    const value = values[field.name]

    if (field.required && !value) {
      errors[field.name] = `${field.label} is required`
    }
  }

  return errors
}
