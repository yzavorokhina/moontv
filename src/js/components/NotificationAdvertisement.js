import { useEffect } from 'react';
import { getElementByLang } from '../utils/langManager';
import { setCurrentTheme } from '../utils/themeManager';
import { setCurrentLang } from '../utils/langManager';
import { setNotificationHidden, getNotificationState, states } from '../utils/notificationManager';

/* A pop-up orange-row advertising-notification: */
export default function NotificationAdvertisement({ context }) {
  

  useEffect(() => {
    const { setLang, setTheme } = context;
    const element = document.getElementById('notification-advertisement');
    const notificationState = getNotificationState();
    
    console.log({ NotificationAdvertisement: 1,  notificationState });

    if (notificationState === states.visible) {
      element.style.visibility = 'visible';
      element.classList.add('fade-in');
    } else {
      element.style.visibility = 'hidden';
      element.classList.add('fade-out');
    }
    const currentThemeName = setCurrentTheme();
    setTheme(currentThemeName);
    const currentLangName = setCurrentLang();
    setLang(currentLangName);
  }, []);

  const handleAuthClick = () => {
    window.location.href = './auth.html';
  }

  const handleClick = () => {
    const element = document.getElementById('notification-advertisement');
    setNotificationHidden();

    element.classList.add('fade-out');

    setTimeout(() => {
      element.style.visibility = 'hidden';
    }, 500);
    
    console.log({ NotificationAdvertisement: 1,  showNotification });
  }

  return (
    <>
      <div className="notification-advertisement" id="notification-advertisement">
        <img className="notification-moon-logo-1" src="./images/notification-moon-1.svg" alt="moon-logo" />
        <img className="notification-moon-logo-2" src="./images/notification-moon-2.svg" alt="moon-logo" />
        <img className="notification-moon-logo-3" src="./images/notification-moon-3.svg" alt="moon-logo" />
        <a href="./auth.html" className="link-wrapper">
          <h4>
            {getElementByLang("notificationAdvertisement", context.currentLang) || "Присоединяйтесь к сообществу межгалактических трансляций на Moon.tv!"}
          </h4>
        </a>
        <button type="button" className="button-notification" onClick={handleAuthClick}>
          {getElementByLang("notificationAdvertisementLogin", context.currentLang) || "Войти / Регистрация"}
        </button>
        <button id="closeButton" type="button" className="btn-close" aria-label="Close" onClick={handleClick}></button>
      </div>
    </>
  );
}