import { Text } from "@chakra-ui/react"

export const FormatComplianceBadgeColumns = (isConfirmation: string) => {
  const styleDefault = {
    fontFamily: 'Roboto',
    fontSize: '14px',
    fontStyle: 'normal',
    fontWeight: '700',
    lineHeight: '18px',
    color: '#FFF',
    borderRadius: '4px',
  }

  return (
    isConfirmation === "CUMPLE"
      ?
      <>
        <Text
          style={{
            background: '#4BBC7A',
            ...styleDefault,
            textAlign: "center"
          }}
        >
          Cumple
        </Text>
      </>
      :
      <>
        <Text
          style={{
            background: '#F56565',
            ...styleDefault,
            textAlign: "center"
          }}
        >
          No cumple
        </Text>
      </>
  )
}
