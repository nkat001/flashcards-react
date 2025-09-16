import React from 'react';
import {
  HStack,
  Heading,
  Center,
  Divider,
  Spacer,
  Button,
  Box
} from '@chakra-ui/react';
import { RepeatIcon } from '@chakra-ui/icons';

export default function Navbar({handleShuffle}) {

  return (
    <div>
    <HStack as='nav' p='10px' marginLeft={'30px'}>
      <Center>
      <Box w={'60px'} h={'60px'}>
        <img src={require('./icon.png')} alt='icon'/>
      </Box>
      <Heading as='nav' color={'red.600'} fontSize={'xxx-large'} marginLeft={'20px'}>Quiz Me</Heading>
      </Center>
      <Spacer />

      <Button 
        colorScheme={'blue'} 
        size={'lg'} 
        fontSize={'x-large'}
        leftIcon={<RepeatIcon boxSize={7}/>} 
        marginRight={'20px'} 
        onClick={handleShuffle}>
          Shuffle
        </Button>

    </HStack>
    <Divider size={'xl'} borderColor={'gray'}/>
    <Divider size={'xl'} borderColor={'gray'}/>
    </div>
  )
}
