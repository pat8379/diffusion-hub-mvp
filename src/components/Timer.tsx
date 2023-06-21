import { Flex, Text, Button} from '@chakra-ui/react'
import React, { Dispatch, SetStateAction } from 'react'
import { useTimer } from 'react-timer-hook';

interface TimerInterface {
  expiryTimestamp: Date;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export const Timer = ({expiryTimestamp, setOpen}: TimerInterface) => {
    const {seconds, minutes, hours, isRunning, pause, resume} = useTimer({
         expiryTimestamp,
        onExpire: () => {}
     })
     const parseTime = (time: number) => {
      if (time < 10) {
        return `0${time}`
      } 
      return time
     }
  return (
    <Flex outline='none' justify='center' align='center'>
        {isRunning ? 
          <Button 
            w='50px'
            h='30px'
            onClick={() => pause()}>
            Stop
          </Button> :
          <Button 
            w='50px'
            h='30px'
            onClick={() => resume()}>
            Start
          </Button>
        }
        <Text ml={4}>
          {`${parseTime(hours)} : ${parseTime(minutes)} : ${parseTime(seconds)}`}
        </Text>
    </Flex>
  )
}
