export const tryParseJSON = (str, defaultValue = {}) => {
    try {
      return JSON.parse(str);
    } catch {
      return defaultValue;
    }
  };
  
  const storage = {
    set: async (name, value, { isJson } = { isJson: true }) => {
      await localStorage.setItem(name, isJson ? JSON.stringify(value) : value);
    },
    get: (name, defaultValue, { isJson } = { isJson: true }) => {
      const res = localStorage.getItem(name) ?? defaultValue;
      if (!isJson) {
        if (res === 'true' || res === 'false') {
          return res === 'true';
        }
        return res;
      }
      return tryParseJSON(res, defaultValue);
    },
    remove: (name) => localStorage.removeItem(name),
    clear: () => localStorage.clear(),
  };
  
  export default storage;
  