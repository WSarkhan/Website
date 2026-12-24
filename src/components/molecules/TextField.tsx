const control =
  'w-full min-w-0 rounded-lg border border-line-strong bg-page px-3 py-2 font-normal'

type TextFieldProps = {
  label: string
  name: string
  maxLength: number
  type?: 'text' | 'email'
  autoComplete?: string
  multiline?: boolean
}

/** A required form field with its label. */
export function TextField({
  label,
  multiline = false,
  type = 'text',
  ...field
}: TextFieldProps) {
  return (
    <label className="grid gap-1 font-semibold">
      {label}
      {multiline ? (
        <textarea
          className={`${control} resize-y`}
          rows={4}
          required
          {...field}
        />
      ) : (
        <input className={control} type={type} required {...field} />
      )}
    </label>
  )
}
