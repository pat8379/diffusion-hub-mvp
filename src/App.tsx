import {ChakraProvider, Grid, AspectRatio, Flex}from '@chakra-ui/react';
import { useState } from 'react';
import Header from './components/Header';
import theme from './theme';

function App() {
  const [open, setOpen] = useState(true)
  const [toggleBrowser, setToggleBrowser] = useState(true)
  return (
    <ChakraProvider theme={theme}>
      <>
        <Header setOpen={setOpen} toggleBrowser={toggleBrowser} setToggleBrowser={setToggleBrowser}/>
        <Grid
          templateColumns={!toggleBrowser ? '1fr' : ['1fr', '1fr','3fr 1fr']}
        >
          <AspectRatio
           ratio={16/9}
           _focus={{ outline: 'none', background: 'none' }}
          >
            {open? <iframe
            title='Diffusion-hub'
            src='https://34.91.188.230:5000/'
            allowFullScreen>

            </iframe> : 
            <Flex
              justify='center'
              align='center'
            >
              Time out
              </Flex>}
          </AspectRatio>
          <AspectRatio ratio={9/16} 
            display={toggleBrowser ? 'block' : 'none'}
          >
              <iframe
                title='file-browser'
                src='http://3.250.18.71:8080'
                allowFullScreen
              >

              </iframe>
          </AspectRatio>
        </Grid>
      </>
    </ChakraProvider>
  );
}

export default App;
