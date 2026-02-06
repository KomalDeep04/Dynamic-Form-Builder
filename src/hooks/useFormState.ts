import { useState } from 'react'
import type { FormSchema } from '../schema/types'
import { validateForm } from '../validation/validateForm'
import type { ValidationErrors } from '../validation/types'

export type FormValues = Record<string, any>

export function useFormState(schema: FormSchema) {
  const [values, setValues] = useState<FormValues>({})
  const [errors, setErrors] = useState<ValidationErrors>({})

  function setValue(name: string, value: any) {
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    setErrors(validateForm(schema, nextValues))
  }

  return {
    values,
    errors,
    setValue,
  }
}
