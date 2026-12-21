import { useEffect } from 'react';
import { getElementByLang } from '../utils/langManager';

// window.addEventListener('scroll', (e) => {
//   console.log('Скроллится сейчас:', e.target);
//   // document, если скроллится страница,
//   // или конкретный div — если внутренний контейнер
// }, true); // capture: true — надёжнее, т.к. scroll не всплывает у обычных элементов

export default function VerticalMenu({ db, showAll, context }) {

    const showItems = 11;


    const truncateByWords = (text, wordCount) => {
        const words = text.split(' ');
        if (words.length <= wordCount) {
            return text;
        }
        return words.slice(0, wordCount).join(' ') + '...';
    }

    function truncateByChars(text, maxLength) {
        if (text.length <= maxLength) {
            return text;
        }
        return text.substring(0, maxLength) + '...';
    }

    const renderCards = () => {
        const { currentLang } = context;
        let streamsFiltered = db.streamsModel.findMany(stream => !stream.promo);

        if (!showAll && streamsFiltered.length > showItems) {
            streamsFiltered = streamsFiltered.slice(0, showItems);
        }

        return streamsFiltered.map(stream => {
            const channel = db.channelsModel.findOneById(stream.channelId);
            const category = db.categoriesModel.findOneById(stream.categoryId);
            const categoryLang = db.categoriesLocalizationModel.findOneByNameAndId(currentLang, category.id);

            return {
                stream,
                channel,
                category,
                streamUrl: "/dist/channel.html?id=" + stream.id,
                categoryUrl: "/dist/category.html?id=" + category.id,
                categoryLang
            }
        });
    }

    const scrollFunction = () => {
        const buttonUp = document.getElementById("buttonUp");
        const reactBody = document.getElementById("react-body");
        // const scrollClient = !!reactBody.scrollHeight > reactBody.clientHeight;

        console.log({ VerticalMenu: 1, scrollFunction: 1, scrollTop: reactBody.scrollTop, scrollHeight: reactBody.scrollHeight, })
        if (reactBody.scrollTop > 20) {
            buttonUp.style.display = "block";
        } else {
            buttonUp.style.display = "none";
        }
    }

    useEffect(() => {
        scrollFunction();
        const box1 = document.getElementById("react-body");

        box1.addEventListener('scroll', function () {
            scrollFunction();
        });
    }, []);

    const handleClick = () => {
        const reactBody = document.getElementById("react-body");

        if ('scrollBehavior' in document.documentElement.style) {
            console.log({ VerticalMenu: 1, handleClick: 1, scrollBehavior: 1 });
            reactBody.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } else {
            console.log({ VerticalMenu: 1, handleClick: 1, scrollBehavior: 0 });
            reactBody.scrollTop = 0; // запасной вариант: резкий скролл
        }
    };

    const changeMenu = (close) => {
        var openBtn = document.getElementById("openBtn");
        const closeBtn = document.getElementById("closeBtn");
        const menu = document.getElementById("vertical-menu");
        var buttonUp = document.getElementById("buttonUp");

        if (close) {
            openBtn.style.display = "block";
            closeBtn.style.display = "none";
            menu.className = "vertical-menu-closed";
            buttonUp.className = "buttonUp-close";
        } else {
            openBtn.style.display = "none";
            closeBtn.style.display = "block";
            menu.className = "vertical-menu-open";
            buttonUp.className = "buttonUp-open";
        }
        console.log({ action: "changeMenu", close });
    }

    return (
        <>
            <div className="vertical-menu-container" style={{ maxWidth: 222 + 'px' }} >
                <nav className="vertical-menu-open" id="vertical-menu">
                    <button className="vertical-menu-title">
                        <h6>{getElementByLang("verticalMenuHeader", context.currentLang) || "Recommended"}</h6>
                        <svg className="recommended" width="30px" height="30px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g id="style=linear">
                                <g id="like">
                                    <path id="vector" d="M7.66003 10.1022L11.76 4.00221C12.16 3.40221 13.16 3.00221 13.96 3.30221C14.86 3.60221 15.46 4.60221 15.26 5.50221L14.76 8.70221C14.66 9.40221 15.16 9.90221 15.76 9.90221H19.76C21.26 9.90221 22.1801 11.0522 21.66 12.5022C21.14 13.9522 20.6801 16.5522 19.26 18.8022C18.6102 19.8318 17.8975 20.5522 16.6801 20.5522C12.6801 20.5522 6.66003 20.5522 6.66003 20.5522" stroke="currentColor" strokeWidth="1" strokeMiterlimit="10" />
                                    <path id="rec" d="M2.18005 10.5522C2.18005 9.99996 2.62777 9.55225 3.18005 9.55225H6.68005C7.23234 9.55225 7.68005 9.99996 7.68005 10.5522V20.5522H3.18005C2.62777 20.5522 2.18005 20.1045 2.18005 19.5522V10.5522Z" stroke="currentColor" strokeWidth="1" />
                                </g>
                            </g>
                        </svg>
                    </button>
                    <ul>
                        {renderCards().map(data => (
                            <li key={data.channel.id}>
                                <div className="menu-element">
                                    <a href={data.streamUrl} className="menu-channel-ava">
                                        <img src={data.channel.iconUrl} title={data.channel.name} alt={data.channel.name} width={40} height={40} />
                                    </a>
                                    <span className="menu-live-dot" aria-hidden="true" />
                                    <div className="menu-channel-info">
                                        <a href={data.streamUrl} className="vertical-menu-channel-name">
                                            {truncateByChars(data.channel.name, 12)}
                                        </a>
                                        <a href={data.categoryUrl} className="vertical-menu-category-name">
                                            {truncateByWords(data.categoryLang.shortName, 3)}
                                        </a>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <button id="closeBtn" className="close-open-menu-button"
                        type="button"
                        aria-label="Закрыть меню"
                        onClick={(e) => changeMenu(true, e)}
                    >
                        <img src={`./images/expand-icon-left-${context.currentTheme}.svg`} title={getElementByLang("closeVerticalMenu", context.currentLang) || "Close menu"} />
                    </button>
                    <button id="openBtn" className="close-open-menu-button"
                        type="button"
                        aria-label="Открыть меню"
                        style={{ display: 'none' }}
                        onClick={(e) => changeMenu(false, e)}
                    >
                        <img src={`./images/expand-icon-right-${context.currentTheme}.svg`} title={getElementByLang("openVerticalMenu", context.currentLang) || "Open menu"} />
                    </button>

                </nav>

                <button id="buttonUp" className="buttonUp-open" onClick={handleClick}>
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M10 17V4M3 10l7-7 7 7" />
                    </svg>
                </button>

            </div>
        </>
    )
}