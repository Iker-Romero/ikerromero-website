'use client'

import ErrorMessage from '@/components/ErrorMessage/ErrorMessage'
import { RegisterOptions, useFormContext } from 'react-hook-form'

type Props = {
  type?: 'email'
  id?: string
  name?: string
  placeholder?: string
  label?: string
  rules?: RegisterOptions
}

const Input = ({
  type,
  id: idProp,
  name,
  placeholder,
  label,
  rules
}: Props) => {
  const { register } = useFormContext() || {}

  const id = idProp || name

  return (
    <div className="flex flex-col gap-2">
      {label && <label htmlFor={id}>{label}</label>}
      <input
        {...{ id, type, placeholder }}
        {...(name && register ? register(name, rules) : {})}
        className="w-full py-2 px-4 bg-primary-dark text-text-light border-none rounded-md placeholder:text-text-dark"
      />
      <ErrorMessage {...{ name }} />
    </div>
  )
}

export default Input
