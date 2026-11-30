import { setLocalStorage, useLocalStorage } from './common';

export const defaultState = 'show';
export const states = { 
    'visible': 'show' ,
    'hidden': 'hide',
};
const storageKey = 'notification';

export const updateNotificationState = (state) => {
  console.log({ updateLang: state });
  setLocalStorage(storageKey, state);

  return state;
}

export const getNotificationState = () => {
  return useLocalStorage(storageKey, defaultState);
}

export const setNotificationState = (state) => {
  console.log({ state });

  updateNotificationState(state);
  return state;
}

export const setNotificationHidden = () => {
  console.log({ currentState: states.hidden });

  return setNotificationState(states.hidden);
}

export const setNotificationVisible = () => {
  console.log({ currentState: states.visible });

  return setNotificationState(states.visible);
}