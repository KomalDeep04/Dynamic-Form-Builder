type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
}

export function TextField({ label, value, onChange, error }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">{label}</label>

      <input
        className={`border rounded px-3 py-2 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  )
}
