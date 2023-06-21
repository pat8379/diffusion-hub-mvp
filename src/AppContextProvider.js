import React, { useState } from 'react';
import { AppContext, useStateWithStorage } from './utils/hooks';
import { AuthModal, EmailVerificationModal } from '@components';
import { storage } from '@libs';
import { useToast } from '@chakra-ui/react';

const AppContextProvider = ({ children }) => {
  const [jwt, setJwtState] = useStateWithStorage(null, 'o_a', {
    isJson: false,
  });

  const toastDefault = useToast();
  const toast = (props) =>
    toastDefault({
      duration: 3000,
      isClosable: true,
      position: 'top',
      ...props,
    });
  const [isOpenLogin, setIsOpenLogin] = useState(false);
  const [isOpenVerification, setIsOpenVerification] = useState(false);


  const setJwt = (jwt) => {
    if (!jwt) {
      storage.remove('o_a');
    }
    setJwtState(jwt);
  };

  return (
    <AppContext.Provider
      value={{
        toast,
        setJwt,
        setIsOpenLogin,
        setIsOpenVerification,
      }}
    >
      {children}
      <AuthModal onClose={() => setIsOpenLogin(false)} isOpen={isOpenLogin} />
      <EmailVerificationModal
        isOpen={isOpenVerification}
        onClose={() => setIsOpenVerification(false)}
      />
    </AppContext.Provider>
  );
};

export { AppContext };
export default AppContextProvider;
