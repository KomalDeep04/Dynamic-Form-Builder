import type { FormSchema } from '../schema/types'
import { TextField } from './fields/TextField'
import { useFormState } from '../hooks/useFormState'
import { shouldRenderField } from '../utils/conditions'

type Props = {
  schema: FormSchema
}

export function FormRenderer({ schema }: Props) {
  const { values, errors, setValue } = useFormState(schema)

  return (
    <div className="flex flex-col gap-4">
      {schema.fields.map((field) => {
        if (!shouldRenderField(field.condition, values)) {
          return null
        }

        if (field.type === 'text') {
          return (
            <TextField
              key={field.name}
              label={field.label}
              value={values[field.name] ?? ''}
              error={errors[field.name]}
              onChange={(val) => setValue(field.name, val)}
            />
          )
        }

        return null
      })}
    </div>
  )
}
