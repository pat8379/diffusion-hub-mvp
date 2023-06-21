import { useState } from 'react';
import { storage } from '@libs';
import { equals } from 'ramda';

const useStateWithStorage = (
 defaultValue,
  storageName,
  opts
) => {
  const [value, setValue] = useState(
    storage.get(storageName, defaultValue, opts),
  );

  const setValueWithStorage = async (val) => {
    if (!equals(val, value)) {
      storage.set(storageName, val, opts);
    }
    setValue(val);
  };

  return [value, setValueWithStorage];
};

export default useStateWithStorage;
