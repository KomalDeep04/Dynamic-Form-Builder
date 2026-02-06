export type Condition =
  | {
      field: string
      equals: string | boolean
    }

export type BaseField = {
  name: string
  label: string
  required?: boolean
  condition?: Condition
}

export type TextFieldSchema = BaseField & {
  type: 'text'
}

export type SelectOption = {
  label: string
  value: string
}

export type SelectFieldSchema = BaseField & {
  type: 'select'
  options?: SelectOption[]
  asyncOptions?: () => Promise<SelectOption[]>
}

export type FieldSchema =
  | TextFieldSchema
  | SelectFieldSchema

export type FormSchema = {
  fields: FieldSchema[]
}
