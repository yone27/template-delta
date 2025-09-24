import {
  IconButton,
  Box,
  CloseButton,
  Flex,
  Icon,
  useColorModeValue,
  Drawer,
  DrawerContent,
  useDisclosure,
  BoxProps,
  FlexProps,
  Image,
  Button,
  GridItem,
  Grid,
  SimpleGrid,
  Text,
  Divider
} from "@chakra-ui/react";
import { FiMenu } from "react-icons/fi";
import {
  BiSolidArrowFromRight,
} from "react-icons/bi";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../../../hooks";
import useDevice from "@/hooks/useDevice";
import { Background } from "..";
import { IOrderedModules, admin } from "../../../shared";
import { UserInfoLogin } from ".";
import { useAppSelector } from "../../../store/slices/hooks/hookStore";
import { useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@chakra-ui/icons";
import './transitionMenu.css';
import { useNavigate } from 'react-router-dom';
import BackToTop from "./Commons/ScrollButton/BackToTop";

export const Menu = ({ children }: any) => {
  const { startLogout } = useAuthStore();
  const { onOpen, onClose, isOpen } = useDisclosure();
  const [isOpenMenu, setIsOpenMenu] = useState(true);
  const { status } = useAuthStore();
  const { isMobile, isTablet } = useDevice();
  const { titleHeader } = useAppSelector(state => state.commons);
  //let inconsMenu: any[] = [];
  const navigate = useNavigate();

  let arrayRecuperado = [];
  let orderedModules: any[] = [];
  let inconsMenu: any[] = [];
  const [profiles, setProfiles] = useState<any>();
  const [menuArray, setMenuArray] = useState<any>();

  useEffect(() => {
    const getProfiles = localStorage.getItem("profiles");
    if (getProfiles)
      setProfiles(JSON.parse(getProfiles));
  }, [])

  useEffect(() => {
    const modulesJSON = localStorage.getItem("modules");

    console.log('modulesJSON', modulesJSON);
    if (modulesJSON) {
      arrayRecuperado = JSON.parse(modulesJSON);
      orderedModules = arrayRecuperado.sort((a: any, b: any) => a.order - b.order);
      if (profiles) {
        inconsMenu = [...admin];
      }
      setMenuArray(orderedModules.map((orderedModules: IOrderedModules) => {
        if (orderedModules.parent === 0) {
          const matchingAdminModule = inconsMenu.find((adminModule) => adminModule.moduleId === orderedModules.moduleId);
          if (matchingAdminModule) {
            return {
              ...orderedModules,
              logoUri: matchingAdminModule.icon,
              path: matchingAdminModule.path,
            };
          }
          return orderedModules;
        }
      }).filter(Boolean));
    }
  }, [profiles])

  useEffect(() => {
    const hasNavigated = localStorage.getItem('hasNavigated');

    if (!hasNavigated && orderedModules.length) {
      const getDefaultRoute = admin.find(x => x.moduleId === orderedModules.find(x => x.parent === 0).moduleId);
      if (getDefaultRoute) {
        navigate(`${getDefaultRoute.path}`);
      }
      localStorage.setItem('hasNavigated', 'true'); // Evitar redirección en futuros reloads
    }
  }, [menuArray]);

  return (
    <>
      {status !== "not-authenticated" ? (
        <>
          <Drawer
            isOpen={isOpen}
            onClose={onClose}
            size={'xs'}
            placement="left"
          >
            <DrawerContent>
              <SidebarContent
                menuArray={menuArray}
                profiles={profiles}
                onClose={onClose}
                //isOpen={isOpen}
                setIsOpen={setIsOpenMenu}
                startLogout={startLogout}
                display={{ base: "none", md: "block" }}
                isMobile={isMobile}
                isTablet={isTablet}
                navigate={navigate}
              />
            </DrawerContent>
          </Drawer>
          <Flex>
            <Background />
            {
              !isMobile && !isTablet &&
              <Box w={isOpenMenu ? "345px" : '100px'} style={{ transition: "width .5s ease-in-out" }} zIndex={1}>
                {
                  !isOpenMenu
                    ?
                    <Box bg={'#00568E'} minH={"100vh"} alignContent={'center'} position={'relative'}>
                      <IconButton
                        aria-label='Search database'
                        onClick={() => setIsOpenMenu(true)}
                        position={'absolute'}
                        right={"-15px"}
                        isRound
                        zIndex={10}
                        style={{
                          width: '24px',
                          color: '#00568E',
                          fontSize: '12px',
                          filter: 'drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.06)) drop-shadow(0px 1px 3px rgba(0, 0, 0, 0.10))',
                          fill: '#CBD5E0'
                        }}
                        size={'sm'}
                        icon={<ArrowRightIcon />}
                      />
                      <Box top={'24px'} ml={'24px'} position={'fixed'}>
                        <Image
                          src="/intelligence/logoIfWhiteNoLetter.svg"
                          alignItems="center"
                          mb={'56px'}
                          onClick={() => navigate('/dashboard')}
                          cursor={'pointer'}
                        />
                        {
                          menuArray.map((link: any) => (
                            <NavItem
                              key={link.description}
                              icon={link.logoUri}
                              link={link}
                              onClose={onClose}
                              mb={'40px'}
                            />
                          ))
                        }
                      </Box>
                      <Box position={'fixed'} bottom={0} display={'flex'} justifyContent={'center'}>
                        <Button
                          colorScheme="blue"
                          variant="logout"
                          leftIcon={<BiSolidArrowFromRight />}
                          size="sm"
                          mb={'60px'}
                          ml={'20px'}
                          onClick={() => {
                            startLogout();
                          }}
                        />
                      </Box>
                    </Box>
                    :
                    <SidebarContent
                      menuArray={menuArray}
                      profiles={profiles}
                      onClose={onClose}
                      //isOpen={isOpen}
                      setIsOpen={setIsOpenMenu}
                      startLogout={startLogout}
                      className={!isOpen ? "animate__animated animate__slideInLeft animate__faster" : "animate__animated animate__slideInRight animate__faster"}
                      display={{ base: "none", md: "block" }}
                      isMobile={isMobile}
                      isTablet={isTablet}
                      navigate={navigate}
                    />
                }
              </Box>
            }
            <Box flex="1">
              <Grid
              //position={"fixed"}
              //w={"100%"}
              >
                <GridItem
                  colSpan={1}
                  display={isMobile || isTablet ? "block" : "none"}
                >
                  <MobileNav
                    onOpen={onOpen}
                    isMobile={isMobile}
                    isTablet={isTablet}
                  />
                </GridItem>
                <GridItem
                  colSpan={isMobile || isTablet ? 1 : 4}
                  overflowY={"auto"}
                  maxH={isMobile || isTablet ? "95vh" : "100vh"}
                  id="backToTopContainer"
                  css={{
                    "&::-webkit-scrollbar": {
                      width: "6px",
                      height: "6px",
                    },
                    "&::-webkit-scrollbar-thumb": {
                      backgroundColor: "#CBD5E0",
                      borderRadius: "8px",
                    },
                  }}
                >
              <BackToTop scrollContainer={document.querySelector('#backToTopContainer')} />
                  <Box display={'flex'} flexDirection={'row'} justifyContent={'space-between'} m={isMobile ? '0px .5rem 0px .5rem' : '40px 24px 0px 24px'} gap={'8px'}>
                    <Box mb={{ base: "14px", md: "0" }} zIndex={1}>
                      <Text
                        fontSize={"31px"}
                        //fontWeight="bold"
                        color="#54595F"
                        fontFamily="Roboto"
                        marginTop={'8px'}
                        mb={'4px'}
                      >
                        {titleHeader}
                      </Text>
                    </Box>
                    <Box mt={'10px'} mb={'14px'}>
                      {
                        isMobile ? null : (<UserInfoLogin />)
                      }
                    </Box>
                  </Box>
                  <Box m={isMobile ? '-10px .5rem 0px .5rem' : '-10px 24px 0px 24px'}>
                    <Divider
                      width="100%"
                      border="1px #A0AEC0 solid"
                      boxSizing="border-box"
                    />
                  </Box>
                  {/* deploy children - main container */}
                  {children}
                </GridItem>
              </Grid>
            </Box>
          </Flex>
        </>
      ) : (
        <Box className="animate__animated animate__fadeIn animate__normal">
          {children}
        </Box>
      )}
    </>
  );
};

interface SidebarProps extends BoxProps {
  menuArray: Array<IOrderedModules>;
  profiles: any;
  onClose: () => void;
  isOpen?: boolean;
  setIsOpen: any;
  startLogout: () => void;
  isMobile: boolean;
  isTablet: boolean;
  className?: string
  navigate?: any;
}

const SidebarContent = ({
  menuArray,
  profiles,
  onClose,
  setIsOpen,
  startLogout,
  isMobile,
  isTablet,
  className,
  navigate,
  ...rest
}: SidebarProps) => {
  return (
    <Box
      bg="#00568E"
      borderRight="1px"
      borderRightColor={useColorModeValue("gray.200", "gray.700")}
      minH={"100vh"}
      {...rest}
      display={"flex"}
      flexDirection={"column"}
      className={className}
      // className={!isOpen ? "animate__animated animate__slideInLeft animate__faster" : "animate__animated animate__slideInRight animate__faster"}
      position={'relative'}
    >
      {
        !isMobile && !isTablet &&
        <Box display={'flex'} alignContent={'end'} height={'100%'} alignItems={'center'} marginLeft={'305px'}>
          <IconButton
            aria-label='Search database'
            onClick={() => setIsOpen(false)}
            position={'absolute'}
            right={"-15px"}
            top={' 50%'}
            isRound
            zIndex={10}
            style={{
              width: '24px',
              color: '#00568E',
              fontSize: '12px',
              filter: 'drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.06)) drop-shadow(0px 1px 3px rgba(0, 0, 0, 0.10))',
              fill: '#CBD5E0'
            }}
            size={'sm'}
            icon={<ArrowLeftIcon />}
          />
        </Box>
      }
      <Flex alignItems="center" justifyContent="center" h={20}>
        <Image
          src="/intelligence/logoIfWhite.svg"
          w="230px"
          height={'59px'}
          mt="56px"
          onClick={() => navigate('/dashboard')}
          cursor={'pointer'}
        />
        <CloseButton
          display={isMobile || isTablet ? "block" : "none"}
          color={"white"}
          onClick={onClose}
          position="absolute"
          variant={"outline"}
          fontSize={"16px"}
          fontWeight={"bold"}
          right="4"
          top="1"
          mt="10px"
        />
      </Flex>
      <Box overflowY="auto" gridRow="2" mt={'72px'} mr={'34px'} ml={'34px'}>
        <SimpleGrid spacing={4}>
          <Box
            overflowY="auto"
            maxH="calc(100vh - 240px)"
            css={{
              "&::-webkit-scrollbar": {
                width: "6px",
                height: "6px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "rgba(0, 0, 0, 0.3)",
              },
            }}
          >
            {
              menuArray && profiles &&
              <Grid templateColumns="repeat(1, 1fr)" gap={"24px"}>
                {
                  menuArray.map((link) => (
                    <NavItem
                      key={link.description}
                      icon={link.logoUri}
                      link={link}
                      onClose={onClose}
                    >
                      {link.description}
                    </NavItem>
                  ))
                }
              </Grid>
            }
          </Box>
        </SimpleGrid>
      </Box>
      <Grid
        templateColumns="repeat(1, 1fr)"
        textAlign={"center"}
        justifyContent={"center"}
        mt={"auto"}
        display="flex"
        alignContent={"flex-end"}
        mb={10}
      >
        <GridItem colSpan={1} w={"full"}>
          <Button
            colorScheme="blue"
            variant="logout"
            leftIcon={<BiSolidArrowFromRight />}
            size="lg"
            onClick={() => {
              startLogout();
            }}
          >
            Salir
          </Button>
          <Box display={'flex'} justifyContent={'center'}>
            <Image
              src="/intelligence/sudebanFooter.svg"
              mt={'33px'}
              style={{
                width: '130px',
                height: '30.132px',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            />
          </Box>
        </GridItem>
      </Grid>
    </Box>
  );
};

const NavItem = ({ icon, children, link, onClose, mb }: any) => {
  return (
    <NavLink
      to={link.path}
      className={({ isActive }) => (isActive ? "link-active" : "link")}
      onClick={onClose}
    >
      <Flex
        align="center"
        mt="8px"
        borderRadius="lg"
        role="group"
        cursor="pointer"
        mb={mb ? mb : "8px"}
        color="white"
        fontSize="20"
        fontFamily="Roboto"
        fontWeight="700"
        ml={"16px"}

      >
        {icon && <Icon mr="4" mb="0" fontSize="24" as={icon} color="white" />}
        {children}
      </Flex>
    </NavLink>
  );
};

interface MobileProps extends FlexProps {
  onOpen: () => void;
  isMobile: boolean;
  isTablet: boolean;
}
const MobileNav = ({ onOpen, isMobile, isTablet, ...rest }: MobileProps) => {
  return (
    <Flex
      mt="4"
      height="20"
      ml="2"
      mr="2"
      mb={-10}
      borderBottomColor={{ base: useColorModeValue("gray.200", "gray.700"), md: 'none' }}
      borderBottomWidth={{ base: "0px", md: '0px', lg: '1px' }}
      justifyContent={"space-between"}
      {...rest}
    >
      <IconButton
        display={isMobile || isTablet ? "flex" : "none"}
        onClick={onOpen}
        variant="outline"
        aria-label="open menu"
        icon={<FiMenu color="#00568E" />}
      />
      {
        isMobile ? (<UserInfoLogin mt="5px" />) : null
      }
    </Flex>
  );
};
