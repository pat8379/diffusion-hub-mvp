import { Box, Text, Flex, Button, Link } from "@chakra-ui/react";
import React, {Dispatch, SetStateAction} from 'react'
import Icon from "./_common/Icon";
import { Timer } from "./Timer";

interface HeaderInterface {
    setOpen: Dispatch<SetStateAction<boolean>>;
    toggleBrowser: boolean;
    setToggleBrowser: Dispatch<SetStateAction<boolean>>;
}

const Header = ({setOpen, toggleBrowser, setToggleBrowser}: HeaderInterface) => {
    const time = new Date()
    time.setSeconds(time.getSeconds() + 60);
  return (
    <Box
        h='62px'
        position='sticky'
        color='white'
        bgColor='black'
        top={0}
        alignItems='center'
        justifyContent='center'
        zIndex={4}
        pt={2}
        w='100%'
        px={6}
        border='1px solid white'
    >
        <Flex alignItems='center' py={2} justify='space-between'>
            <Text>
                DiffusionHub
            </Text>
            <Flex justify='center' align='center' outline='none'>
                <Timer expiryTimestamp={time} setOpen={setOpen}/>
                {toggleBrowser ? 
                    // <Button display='flex' bac>
                        <Icon name='showBrowser' as='Button' ml={4} h='20px' w='20px' onClick={() => setToggleBrowser(false)}
                        cursor='pointer'/>
                    // </Button>
                        :
                    <Icon name='closeBrowser' ml={4} h='20px' w='20px' onClick={() => setToggleBrowser(true)}
                        cursor='pointer'
                    /> }
                <Link 
                    ml={4}
                    isExternal
                    href="http://3.250.18.71:8080"
                    pb={0.5}
                >
                    <Icon name='externalLink' h='23px' w='23px'/>
                </Link>
                <Button 
                    w='50px'
                    h='30px'
                    ml={4}>
                    Login
                </Button>
            </Flex>

        </Flex>
        
    </Box>
  )
}

export default Header