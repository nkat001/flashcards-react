import React from 'react'
import {
    SimpleGrid,
    Card,
    CardHeader,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import Navbar from './Navbar';

function CardItem({id, question, answer}) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  }

  const getRandomInt = () => {
    let min = 120;
    let max = 256;
    min = Math.floor(min);
    max = Math.floor(max);
    console.log(min, max);
    return Math.floor(Math.random() * (max - min)) + min; //The maximum is exclusive and the minimum is inclusive
  }

  return (
    <Card 
    key={id} 
    h='210px' 
    bg={`rgb(${getRandomInt()}, ${getRandomInt()}, ${getRandomInt()})`}
    border='2.5px solid' 
    borderColor={'gray'}
    display={'flex'}
    justifyContent={'center'}
    onClick={handleFlip} >
    <CardHeader fontFamily={'inherit'} textAlign={'center'} fontSize={'xx-large'} fontWeight={500}>
      {isFlipped ? answer : question}
    </CardHeader>
  </Card>
  )
}

export default function Cards() {

  const [cardItems, setCardItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/questions')
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setCardItems(data);
      })
  }, []);

  const handleShuffle = () => {
    const shuffledItems = [...cardItems].sort(() => Math.random() - 0.5); // Shuffle the array
    setCardItems(shuffledItems);
  }

  return (
    <>
    <Navbar handleShuffle={handleShuffle}/>
    <div style={{ maxHeight: '500px', overflow: 'hidden' }}>
      <SimpleGrid p='30px' minChildWidth='250px' spacing={10}>
        {cardItems && cardItems.map(ques => (
          <CardItem key={ques.id}  {...ques}/>
        ))}
      </SimpleGrid>
    </div>
    </>
  )
}
