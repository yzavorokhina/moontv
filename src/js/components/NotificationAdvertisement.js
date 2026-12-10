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
    const buttonUpBox = document.getElementById("buttonUpBox");
    const notificationState = getNotificationState();
    
    console.log({ NotificationAdvertisement: 1,  notificationState });

    if (notificationState === states.visible) {
      element.style.visibility = 'visible';
      element.classList.add('fade-in');
      buttonUpBox.classList.add('banner-visible');
    } else {
      element.style.visibility = 'hidden';
      element.classList.add('fade-out');
      buttonUpBox.classList.remove('banner-visible');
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
    const buttonUpBox = document.getElementById("buttonUpBox");
    setNotificationHidden();

    element.classList.add('fade-out');
    buttonUpBox.classList.remove('banner-visible');

    setTimeout(() => {
      element.style.visibility = 'hidden';
    }, 500);
    
    console.log({ NotificationAdvertisement: 1,  showNotification });
  }

  return (
    <>
      <div className="notification-advertisement" id="notification-advertisement">
        <img className="notification-moon-logo-1" src="./images/notification-moon-1.svg" alt="moon.tv" />
        <img className="notification-moon-logo-2" src="./images/notification-moon-2.svg" alt="moon.tv" />
        <img className="notification-moon-logo-3" src="./images/notification-moon-3.svg" alt="moon.tv" />
        <a href="./auth.html" className="link-wrapper">
          <h4>
            {getElementByLang("notificationAdvertisement", context.currentLang) || "Join the community of intergalactic broadcasts on Moon.tv!"}
          </h4>
        </a>
        <button type="button" className="button-notification" onClick={handleAuthClick}>
          {getElementByLang("notificationAdvertisementLogin", context.currentLang) || "Log in / Registration"}
        </button>
        <button id="closeButton" type="button" className="btn-close" aria-label="Close" onClick={handleClick}></button>
      </div>
    </>
  );
}