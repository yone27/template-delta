import { jwtDecode } from 'jwt-decode';
import { useEffect, useState } from 'react';
import { ProfilesEntities } from '../../../../../Entities';
import { Box, Flex, Grid, GridItem, Image, Text } from '@chakra-ui/react';


export interface UserInfoLogin {
    exp: number,
    firstName: string,
    iat: number,
    id: string,
    lastName: string,
    profile: ProfilesEntities,
    secondLastName: string,
    secondName: string,
    username: string,
}
interface Props {
    mt?: string
}

export const UserInfoLogin: React.FC<Props> = ({mt}) => {
    const [userInfo, setUserInfo] = useState<UserInfoLogin>();
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setUserInfo(jwtDecode(token));
        }
    }, [])

    return (
        <Flex
            style={{
                borderRadius: '20px',
                border: '0.5px solid var(--gray-400, #A0AEC0)',
                background: '#D0E2FB',
            }}
            maxW={'300px'}
            height={'32px'}
            gap={2}
            alignItems={'center'}
            //mb={2}
            p={1.5}
            className='animate__animated animate__fadeIn animate__normal'
            mt={mt}
        >
            <Box>
                <AvatarUser />
            </Box>
            <Box>
                <Text
                    style={{
                        color: '#4A5568',
                        fontFamily: 'Roboto',
                        fontSize: '14px',
                        fontStyle: 'normal',
                        fontWeight: '700',
                        lineHeight: '18px',
                    }}
                    mt={1}
                    noOfLines={1}
                >
                    {userInfo?.firstName} {userInfo?.lastName}
                </Text>
            </Box>
            <Box>
                <Text
                    style={{
                        color: '#00568E',
                        fontFamily: 'Roboto',
                        fontSize: '14px',
                        fontStyle: 'normal',
                        fontWeight: '700',
                        lineHeight: '18px',
                    }}
                    justifyItems={'flex-end'}
                    mt={1}
                    noOfLines={1}
                >
                    {userInfo?.profile.profile}
                </Text>
            </Box>
        </Flex>
    )
}

const AvatarUser = () => {
    return (
        <Grid>
            <GridItem>
                <Image
                    w={"20px"}
                    src='/intelligence/useravatar.svg'
                />
            </GridItem>
        </Grid>
    )
}
