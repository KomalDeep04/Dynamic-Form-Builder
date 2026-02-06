import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { TextField } from '../components/fields/TextField'

const meta: Meta<typeof TextField> = {
  title: 'Form/TextField',
  component: TextField,
}

export default meta
type Story = StoryObj<typeof TextField>

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState('')

    return (
      <TextField
        label="Name"
        value={value}
        onChange={setValue}
      />
    )
  },
}

export const WithError: Story = {
  render: () => {
    const [value, setValue] = useState('')

    return (
      <TextField
        label="Email"
        value={value}
        onChange={setValue}
        error="This field is required"
      />
    )
  },
}
