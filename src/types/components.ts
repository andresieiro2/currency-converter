export interface CurrencySelectorProps {
  currencies: string[]
  value: string
  onChange: (value: string) => void
  placeholder: string
}

export interface AmountInputProps {
  value: string
  onChange: (value: string) => void
}

export interface DateInputProps {
  value: string
  onChange: (value: string) => void
}

export interface ConvertButtonProps {
  onClick: () => void
}

export interface SwapButtonProps {
  onClick: () => void
}

export interface ResultProps {
  result: string
}

export interface ErrorMessageProps {
  error: string
}