import { setLocalStorageWithTTL, getLocalStorageWithTTL } from './common';

export const defaultState = 'show';
export const states = { 
    'visible': 'show' ,
    'hidden': 'hide',
};
const storageKey = 'notification';
const notificationTTLSeconds = 24 * 60 * 60;

export const updateNotificationState = (state) => {
  console.log({ updateLang: state });
  setLocalStorageWithTTL(storageKey, state, notificationTTLSeconds);

  return state;
}

export const getNotificationState = () => {
  const notificationState = getLocalStorageWithTTL(storageKey);
  return notificationState || defaultState;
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