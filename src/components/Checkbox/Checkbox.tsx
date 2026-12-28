'use client'

import { ReactNode } from 'react'
import { RegisterOptions, useFormContext } from 'react-hook-form'

import ErrorMessage from '../ErrorMessage/ErrorMessage'

type Props = {
  name: string
  label: string | ReactNode
  rules?: RegisterOptions
  id?: string
}

const Checkbox = ({ name, rules, id: idProp, label }: Props) => {
  const { register } = useFormContext()

  const id = idProp || name

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-4 items-center">
        <input
          className="custom-checkbox appearance-none w-5 h-5"
          type="checkbox"
          {...{ id }}
          {...(name && register ? register(name, rules) : {})}
        />
        {label && <label htmlFor={id}>{label}</label>}
      </div>
      <ErrorMessage {...{ name }} />
    </div>
  )
}

export default Checkbox
