export const localStorageDefaultTTLSeconds = 24 * 60 * 60;  

export function getUrlParams() {
  const search = window.location.search;
  if (!search) return {};

  const params = new URLSearchParams(search);
  const obj = {};

  for (let [key, value] of params) {
    obj[key] = value;
  }

  return obj;
}

export const setLocalStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Ошибка записи в localStorage:', error);
  }
};

export const useLocalStorage = (key, initialValue) => {
  let storedValue = initialValue;
  try {
    const item = window.localStorage.getItem(key);
    storedValue = item ? JSON.parse(item) : initialValue;
    setLocalStorage(key, storedValue);
  } catch (error) {
    console.error('Ошибка чтения из localStorage:', error);
  }

  return storedValue;
}

export const setLocalStorageWithTTL = (key, value, ttlSeconds = localStorageDefaultTTLSeconds) => {
  const item = {
    value: value,
    expiry: Date.now() + (ttlSeconds * 1000) // время в миллисекундах
  };
  try {
    window.localStorage.setItem(key, JSON.stringify(item));
  } catch (error) {
    console.error('Ошибка записи в localStorage:', error);
  }
};

export const getLocalStorageWithTTL = (key) => {
  let storedValue;
  let item;
  
  try {
    item = window.localStorage.getItem(key);
    storedValue = item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('Ошибка чтения из localStorage:', error);
  }

  if (!storedValue) return null;

  if (Date.now() > storedValue.expiry) {
    localStorage.removeItem(key); // «очищаем» при обнаружении
    return null;
  } else {
    console.log('getLocalStorageWithTTL:localStorage:', { now: Date.now(), expiry: storedValue.expiry, storedValue });
  }

  return storedValue;
}