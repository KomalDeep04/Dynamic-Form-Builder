import type { Meta, StoryObj } from '@storybook/react'
import { FormRenderer } from '../components/FormRenderer'
import type { FormSchema } from '../schema/types'

const schema: FormSchema = {
  fields: [
    {
      type: 'text',
      name: 'firstName',
      label: 'First name',
      required: true,
    },
    {
      type: 'text',
      name: 'lastName',
      label: 'Last name',
      condition: {
        field: 'firstName',
        equals: 'John',
      },
    },
  ],
}

const meta: Meta<typeof FormRenderer> = {
  title: 'Form/FormRenderer',
  component: FormRenderer,
  args: {
    schema, // 👈 THIS is what was missing
  },
}

export default meta
type Story = StoryObj<typeof FormRenderer>

export const Basic: Story = {}
