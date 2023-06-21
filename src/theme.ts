import { extendTheme } from '@chakra-ui/react';
import { icons } from './icons';

const theme = extendTheme({
    fonts: {
      body: `'DM Sans', sans-serif`,
    },
    styles: {
      global: {
        html: {
          minHeight: '100%',
          overflowX: 'hidden',
        },
        body: {
          // background: colorMode === 'dark' ? 'gray.800' : 'white',
          background: 'white',
          height: '100%',
        },
        a: {
          cursor: 'pointer',
        },
        '#root': {
          height: '100%',
        },
        'select, button, :focus:not(:focus-visible):not([role="dialog"]):not([role="menu"])':
          {
            boxShadow: 'none !important',
          },
        'input[type="date"]::-webkit-calendar-picker-indicator': {
          filter: 'invert(0.5)',
          cursor: 'pointer',
        },
        'input[type=date]:required:invalid::-webkit-datetime-edit': {
          color: 'transparent',
        },
      },
    },
    icons
})

export default theme;