import React from 'react';
import PropTypes from 'prop-types';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  ModalCloseButton,
} from '@common';
import { AuthForm } from '@components';
import { isMobile } from 'react-device-detect';

const AuthModal = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      returnFocusOnClose={false}
      {...(isMobile ? { size: 'full' } : {})}
    >
      <ModalOverlay onFocus={{}} />
      <ModalContent
        {...(isMobile
          ? {
              size: 'full',
              mt: 0,
              borderRadius: 'none',
              p: 'env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)',
            }
          : {})}
        bg="#171717"
        border="1px solid #353535"
        borderRadius="12px"
      >
        {isMobile && <ModalCloseButton />}
        <ModalBody>
          <AuthForm onSubmitSuccess={onClose} />
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

AuthModal.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
};

export default AuthModal;
