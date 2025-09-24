import { Input } from "@chakra-ui/react"

export const InputHelper = ( props : {
  type: string,
  maxLength?: number,
  onChangeMethod?: any,
  placeHolder?: string,
  value?: any
  id: string,
  name: string
}) => {
  const { 
    type,
    maxLength,
    onChangeMethod,
    placeHolder,
    value,
    id,
    name
  } = props;
  
  return (
    <Input 
        id={id}
        name={name}
        type={type}
        maxLength={maxLength} 
        onChange={onChangeMethod}
        focusBorderColor={'teal.400'}
        placeholder={placeHolder}
        value={value}
    />
  )
}
