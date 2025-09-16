import Cards from "./Cards";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";

function App() {

const fonts = {
  heading: 'Tahoma'
}

const theme = extendTheme({ fonts });

  return (
    <ChakraProvider theme={theme}>
    <Cards />
    </ChakraProvider>
  );
}

export default App;