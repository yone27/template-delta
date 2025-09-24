import { Card, CardBody, Grid, GridItem, Text } from "@chakra-ui/react"
import { CardReport } from "./CardReport"
import useDevice from "@/hooks/useDevice"
import { useMemo } from "react"
import { CSSTransition, TransitionGroup } from "react-transition-group"

interface Props {
  filterInput: string,
  startSelect?: boolean,
  reportCards: any,
  isFavoriteActive?: boolean,
}

export const CardsReports: React.FC<Props> = ({ filterInput, startSelect, reportCards, isFavoriteActive }) => {
  const { isMobile, isTablet } = useDevice();
  const templateColumns = isMobile ? 'repeat(1, 1fr)' : isTablet ? 'repeat(3, 1fr)' : 'repeat(4, 1fr)'

  // Filtro de cards
  const filteredCards = useMemo(() => {
    return typeof filterInput === 'string' && filterInput.length > 0
      ? reportCards.filter((card: any) =>
        card.title
          .toLocaleLowerCase()
          .includes(filterInput?.toLocaleLowerCase())
      )
      : startSelect === true ? reportCards.filter((card: any) => card.status === startSelect)
        : reportCards
  }, [reportCards, startSelect, filterInput])

  return (
    <Grid templateColumns={templateColumns} gap={6}>
      {
        filteredCards.length === 0 ?
          <GridItem colSpan={4}>
            <Card
              style={{
                background: 'white',
                borderRadius: '8px',
              }}
            >
              <CardBody
                padding={4}
              >
                <Text>Búsqueda no encontrada</Text>
              </CardBody>
            </Card>
          </GridItem>
          :
          <TransitionGroup component={null}>
            {filteredCards.map((item: any) => (
              <CSSTransition key={item.id} timeout={200} classNames={{
                enter: 'animate__animated animate__zoomIn animate__normal',
                exit: 'animate__animated animate__zoomOut animate__normal'
              }} >
                <CardReport card={item} isFavoriteActive={isFavoriteActive} />
              </CSSTransition>))}
          </TransitionGroup>
      }
    </Grid>
  )
}
