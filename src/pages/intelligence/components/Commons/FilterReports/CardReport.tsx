import React from 'react'
import { Box, Button, Card, CardBody, CardHeader, Flex, GridItem, Heading, Icon, Text } from "@chakra-ui/react"
import { StarIcon } from "@chakra-ui/icons";
import { Link } from 'react-router-dom';
import './style.css'
import { useReportStore } from '../../../../../hooks/useReportStore';
import { ICardsReports } from '@/Entities/Commons/CardsReports';

interface Props {
  card: ICardsReports
  isFavoriteActive?: boolean
}

export const CardReport: React.FC<Props> = ({ card, isFavoriteActive }) => {
  const { reportCardFavorite } = useReportStore()

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    reportCardFavorite(card.title)
  };

  return (
    <GridItem className={'animate__animated animate__zoomIn animate__normal'}>
      <Link to={card.link}>
        <Card maxW='md' className="card-container">
          {isFavoriteActive && <CardHeader pb={"0"}>
            <Flex justifyContent={'flex-end'}>
              <Button className={`card-reports-btn ${card.status === true ? 'primary' : 'disabled'}`} disabled={card.status === true ? true : false} onClick={handleButtonClick}>
                <Icon as={StarIcon} boxSize={4} color={card.status ? '' : '#CBD5E0'} />
              </Button>
            </Flex>
          </CardHeader>}
          <CardBody className="card-report-body" pt={0}>
            <Box display={'flex'} justifyContent={'center'} mb={'16px'}>
              <Icon as={card.iconPrimary} boxSize={16} color='#00568E' />
            </Box>
            <Heading className="card-report-heading" mb={"16px"}>
              {card.title}
            </Heading>
            <Text className="card-report-description">
              {card.description}
            </Text>
          </CardBody>
        </Card>
      </Link>
    </GridItem>)
}
