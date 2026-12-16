import { useState, useEffect } from 'react';
import SearchForm from './SearchForm';
import { setCurrentTheme, setNextTheme } from '../utils/themeManager';
import { setCurrentLang, setNextLang } from '../utils/langManager';
import { getElementByLang } from '../utils/langManager';

export default function Header({ setTheme, currentTheme, currentLang, setLang, context }) {

    const [currentUser, setUser] = useState('currentUser');

    useEffect(() => {
        const currentThemeName = setCurrentTheme();
        const currentLangName = setCurrentLang();
        setTheme(currentThemeName);
        setLang(currentLangName);

        const authStr = localStorage.getItem('auth');
        const auth = authStr ? JSON.parse(authStr) : {};
        setUser(auth);
    }, []);

    const changeTheme = () => {
        const currentThemeName = setNextTheme();
        setTheme(currentThemeName);
    };

    const changeLang = () => {
        const currentLangName = setNextLang();
        setLang(currentLangName);
    };

    const handleClick = (url) => {
        console.log({ url });
        window.location.href = url;
    };

    return (
        <>
            <div id="react-header" className="site-header">
                <header className="site-header">
                    <SearchForm currentTheme={currentTheme} currentLang={currentLang} />
                    <div className="logo-container">
                        <a href="./index.html" className="logo-img">
                            <img id="site-logo" src={`./images/logo-moon-header-${currentTheme}.png`} alt="Moon.TV" title="Moon.TV"
                                className="logo-icon" />
                        </a>
                        <h1 id="logo-text" className="logo-text">Jupiter.tv</h1>
                    </div>
                    <div className="container-menu">
                        <button className="menu-button"
                            type="button"
                            aria-label="Включить звук"
                            title="mute all sounds"
                            onClick={(e) => handleClick("./notFound.html", e)}>
                            <img src={`./images/header-icon-music-${currentTheme}.svg`} alt={getElementByLang("muteButton", context.currentLang) || "Mute"} title={getElementByLang("muteButton", currentLang) || "Mute all sounds"} />
                        </button>
                        <button id="themeToggle"
                            className="menu-button"
                            type="button"
                            aria-label="Переключить тему оформления"
                            title="change theme"
                            onClick={changeTheme}>
                            <img src={`./images/header-icon-theme-${currentTheme}.svg`} alt={getElementByLang("themeButton", context.currentLang) || "Theme"} title={getElementByLang("themeButton", currentLang) || "Change theme"} />
                        </button>
                        <button className="menu-button"
                            type="button"
                            aria-label="Выбрать язык оформления"
                            title="change language"
                            onClick={changeLang}>
                            <img src={`./images/header-icon-globe-${currentTheme}.svg`} alt={getElementByLang("languageButton", context.currentLang) || "Language"} title={getElementByLang("languageButton", currentLang) || "Change language"}/>
                        </button>
                        <button className="menu-button"
                            type="button"
                            aria-label="Войти в свой аккаунт"
                            title="login or registration"
                            onClick={(e) => handleClick("./auth.html", e)}>
                            <img src={`./images/header-icon-login-${currentTheme}.svg`} alt={getElementByLang("loginButton", context.currentLang) || "Login"} title={getElementByLang("loginButton", currentLang) || "Login or registration"} />
                        </button>
                        <div className="login">
                            <button className="login-button"
                                type="button"
                                aria-label="Войти в личный кабинет"
                                onClick={(e) => handleClick("./auth.html", e)}>
                                <img src={`./images/${currentUser.iconUrl || 'avatar-disabled-dark.jpg'}`}
                                    fetchPriority="high"
                                    alt={currentUser.iconUrl ? "User avatar" : "Temporary avatar"} 
                                    title={getElementByLang("personalAccount", currentLang) || "User personal account"} />
                            </button>
                        </div>
                    </div>
                </header>
            </div>
        </>
    )
}