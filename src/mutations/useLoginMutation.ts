import { fetch } from '@libs';
import { POST_LOGIN } from '@api';
import { useMutation } from 'react-query';
import { UserLogin } from './types';
const login = ({ email, password }: UserLogin) =>
  fetch(POST_LOGIN, {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

export default (...args: any[]) => useMutation(login, ...args);
