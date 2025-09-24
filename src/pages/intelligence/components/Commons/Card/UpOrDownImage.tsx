import { Image } from "@chakra-ui/react";

interface UpOrDownImageProps {
    value: number
}
export const UpOrDownImage = ( props: UpOrDownImageProps ) => {
    const { value } = props;
    return (
        <>
        {
          Math.sign( value ) === -1
          ?
          <Image
            src="/intelligence/chartdown.svg"
            width={'22px'}
            height={'22px'}
          />
          :
          <Image
            src="/intelligence/chartup.svg"
            width={'22px'}
            height={'22px'}
          />
        }
        </>
      )
}
