import { Card, CardBody } from "@chakra-ui/react"

interface CardWhiteProps {
    background?: string,
    borderRadius?: string,
    border?: string,
    width?: string,
    height?: string,
    minHeight?: string,
    style?: any,
    children: any,
    className?: string,
    boxShadow?: string,
    widthBody?: string
    paddingBody?: number
}
export const CardWhite = ( props: CardWhiteProps ) => {
    const { background, borderRadius, border, width, height, children, style, className, boxShadow, minHeight, widthBody, paddingBody } = props;
    return (
        <Card
            style={{
                background: background ? background : 'white',
                borderRadius: borderRadius ? borderRadius : '0px',
                border: border ? border: '0px',
                width: width ? width : '100%',
                height: height ? height : '100%',
                minHeight: minHeight ? minHeight : '',
                boxShadow: boxShadow ? boxShadow : '',
                ...style
            }}
            className={className ? className : ''}
        >
            <CardBody
                style={{
                    width: widthBody ? widthBody : ''
                }}
                padding={paddingBody}
            >
                {
                    children
                }
            </CardBody>
        </Card>
    )
}
