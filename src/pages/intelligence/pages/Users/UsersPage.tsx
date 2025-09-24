import {
  Box,
  Button,
  Grid,
  GridItem,
  Switch,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { BiSolidUserPlus } from "react-icons/bi";
import { BsFillPencilFill, BsKeyFill, BsPersonSquare } from "react-icons/bs";
import { useLocation, useNavigate, } from "react-router-dom";
import { UsersEntities } from "@/Entities/Users/UsersEntities";
import { ParamsUsersProps, useUserStore } from "@/hooks";
import useBreadcrumbTitle from "@/hooks/useBreadcrumbTitle";
import useDevice from "@/hooks/useDevice";
import { StatusModal } from "@/shared/components/StatusModal";
import { setToastInfo } from "@/store/slices/commons/commonsSlice";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { onLogoutUsers } from "@/store/slices/users/userSlice";
import { columnsUserTable } from "./components/UsersTableColumns";
import { CrudButton } from "@/pages/intelligence/components/Commons/Tables/components/Buttons/CrudButton";
import { CardWhiteTable } from "@/pages/intelligence/components/Commons/Tables/components/CardWhiteTable";
import { ViewUserPage } from "./components/ViewUserPage";

export const UsersPage = () => {
  useBreadcrumbTitle('Usuarios')
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isOpenConfirmModal,
    onOpen: onOpenConfirmModal,
    onClose: onCloseConfirmModal,
  } = useDisclosure();

  const [status, setStatus] = useState("");
  const navigate = useNavigate();
  const navigateTo = () => {
    navigate("/usuario/crear-usuario");
  };

  const {
    data: users,
    viewUser,
    count,
    startChangeStatus,
    startGetOneUser,
    startGetUsers,
    startResetPassword
  } = useUserStore();

  const [typeActionStatus, setTypeActionStatus] = useState('');
  const [indexPage, setIndexPage] = useState(0);

  const changeStatus = async (checked: boolean) => {
    let status = "";
    status = checked ? (status = "A") : (status = "I");
    setTypeActionStatus(
      !checked
        ?
        'desactivar'
        :
        'activar'
    );
    setStatus(status);
    onOpenConfirmModal();
  };

  const [userIdResetPassword, setUserIdResetPassword] = useState('');
  const changePassword = async (userId: string) => {
    setTypeActionStatus(
      'resetPassword'
    );
    setUserIdResetPassword(userId);
    onOpenConfirmModal();
  }

  //filter on state from UserFilter.tsx
  const [filterSearchUser, setFilterSearchUser] = useState<ParamsUsersProps>({});
  const [filterLimit, setFilterLimit] = useState<number>(10);
  const [filterOffset, setFilterOffset] = useState<number>(0);

  const updateStatus = async () => {
    onCloseConfirmModal();
    setLoading(true);
    if (userSelectedSwitch) {
      const res = await startChangeStatus(userSelectedSwitch.id, status);
      if (res) {
        dispatch(setToastInfo({
          showToast: true,
          messageToast: {
            title: 'Operación exitosa',
            description: res,
            status: 'success'
          }
        }));
        setTimeout(() => {
          setUsersTable([]);
          startGetUsers(filterSearchUser);
        }, 300);
      }
    }
  };
  const resetPassword = async () => {
    onCloseConfirmModal();
    setLoading(true);
    const res = await startResetPassword(userIdResetPassword);
    if (res) {
      dispatch(setToastInfo({
        showToast: true,
        messageToast: {
          title: 'Operación exitosa',
          description: res,
          status: 'success'
        }
      }));
      setTimeout(() => {
        setUsersTable([]);
        startGetUsers(filterSearchUser);
      }, 300);
    }
  };

  const handleModalClose = () => {
    onCloseConfirmModal();
    dispatch(setToastInfo({
      showToast: true,
      messageToast: {
        title: 'Operación cancelada',
        description: 'Operación cancelada',
        status: 'error'
      }
    }));
    setLoading(true);
    setTimeout(() => {
      setUsersTable([]);
      startGetUsers(filterSearchUser);
    }, 300);
  };

  const getOneUser = (id: string, modal?: number) => {
    startGetOneUser(id, modal);
    modal && onOpen();
  };

  const dispatch = useAppDispatch();
  const [usersTable, setUsersTable] = useState<UsersEntities[]>([]);
  const [loading, setLoading] = useState(false);
  const { documentTypes } = useAppSelector(state => state.commons);
  const { isMobile, isTablet } = useDevice();
  const [userSelectedSwitch, setUserSelectedSwitch] = useState<UsersEntities>();
  const getUsersMapped = () => {
    return users.map((user: any) => {
      return {
        firstName: `${user.firstName} ${user.secondName ? user.secondName : ''} ${user.lastName} ${user.secondLastName ? user.secondLastName : ''}`,
        document: documentTypes.find(x => x.identityDocumentTypeId == user.documentType)?.documentType + '-' + user.document,
        username: user.username,
        profile: user.profile.profile,
        bankingEntity: user.bankingEntity.bankingEntity,
        status: (
          <>
            <Switch
              id={user.id}
              isChecked={user.statusId === '1'}
              onChange={(event: any) => {
                setUserSelectedSwitch(user);
                changeStatus(event.target.checked);
              }}
            />
          </>
        ),
        action: (
          <Box
            style={
              isMobile || isTablet
                ? { display: "flex", alignItems: "center" }
                : { alignItems: "center" }
            }
          >
            <Button
              variant="link"
              color="#00568E"
              marginRight="5px"
              _hover={{
                background: "none",
                color: "teal.500",
              }}
              onClick={() => getOneUser(user.id, 1)}
            >
              <BsPersonSquare />
              <Text variant="actionTextBtn">
                Ver
              </Text>
            </Button>

            <Button
              variant="link"
              color="#00568E"
              marginLeft="8px"
              _hover={{
                background: "none",
                color: "teal.500",
              }}
              onClick={() => getOneUser(user.id)}
            >
              <BsFillPencilFill />
              <Text variant="actionTextBtn">
                Editar
              </Text>
            </Button>

            <Button
              variant="link"
              color="#00568E"
              marginLeft="8px"
              _hover={{
                background: "none",
                color: "teal.500",
              }}
              onClick={() => {
                changePassword(user.id);
              }}
            >
              <BsKeyFill />
              <Text variant="actionTextBtn">
                Restablecer clave
              </Text>
            </Button>
          </Box>
        )
      }
    });
  }

  const location = useLocation();
  useEffect(() => {
    if (location.state) {
      if (location.state.from === 'updateUserSuccess') {
        startGetUsers(filterSearchUser)
        return;
      }
    }
    if (location.state) {
      if (!location.state.from.pathname.includes('/usuario/editar-usuario')
        || location.state.from.pathname.includes('/usuario/crear-usuario')) {
        dispatch(onLogoutUsers())
      }
    } else {
      dispatch(onLogoutUsers())
    }
  }, [])


  useEffect(() => {
    if (users) {
      const mappedUser = getUsersMapped();
      setUsersTable(mappedUser);
      setLoading(false);
    } else {
      setUsersTable([]);
      setLoading(false);
    }
  }, [users])

  return (
    <>
      <Grid
        templateColumns="repeat(5, 1fr)"
        className="animate__animated animate__fadeIn animate__normal"
        m={isMobile ? 2 : 6}
      >
        <GridItem colSpan={5} display={'flex'} justifyContent={'flex-end'} mb={'24px'}>
          <CrudButton
            navigateTo={navigateTo}
            IconButton={BiSolidUserPlus}
            buttonText='Crear Usuario'
          />
        </GridItem>
        <GridItem colSpan={5}>
          <CardWhiteTable
            data={usersTable}
            columns={columnsUserTable}
            minHeight="300px"
            isBordered={true}
            isShadow={true}
            border="16px"
            typeFilter="users"
            loading={loading}
            setLoading={setLoading}
            setFilterSearchUser={setFilterSearchUser}
            isPaginate={true}
            count={count}
            setFilterLimit={setFilterLimit}
            setFilterOffset={setFilterOffset}
            filterLimit={filterLimit}
            filterOffset={filterOffset}
            indexPage={indexPage}
            setIndexPage={setIndexPage}
          />
        </GridItem>
        <GridItem colSpan={5}>
          <ViewUserPage isOpen={isOpen} onClose={onClose} data={viewUser} />
        </GridItem>
        <GridItem colSpan={5}>
          <StatusModal
            isOpen={isOpenConfirmModal}
            onClose={() => handleModalClose()}
            updateStatus={updateStatus}
            typeActionStatus={typeActionStatus}
            nameActionStatus={'este usuario'}
            resetPassword={resetPassword}
          />
        </GridItem>
      </Grid>
    </>
  );
};
