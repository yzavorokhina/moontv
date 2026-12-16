import { useRef, useState, useEffect } from 'react';
import { getElementByLang } from '../utils/langManager';
import { getUrlParams } from '../utils/common';

export default function SearchForm({ currentTheme, currentLang }) {

    const params = getUrlParams();
    console.log({ params }); // '1'

    const search = params.q;

    const [listening, setListening] = useState(false);
    const [searchPlaceholder, setSearchPlaceholder] = useState("");
    const recognitionRef = useRef(null);

    useEffect(() => {
        const searchInput = document.getElementById('site-search');
        searchInput.value = search || "";
    });

    const voiceSearch = () => {
        const voiceBtn = document.getElementById('voiceBtn');
        const searchInput = document.getElementById('site-search');
        const sarchForm = document.getElementById('searchForm');

        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SR) {
            // Нет поддержки — прячем кнопку, чтобы не путать пользователя
            voiceBtn.style.display = 'none';
            return;
        }

        const recognition = recognitionRef.current ?? new SR();
        recognitionRef.current = recognition;

        recognition.maxAlternatives = 1;
        recognition.continuous = false;  // слушаем один раз, не бесконечно
        recognition.interimResults = false;

        if (currentLang === "eng") {
            recognition.lang = 'en-EN';
        } else if (currentLang === "rus") {
            recognition.lang = 'ru-RU';
        } else {
            recognition.lang = 'ru-RU';
        }

        recognition.onstart = () => {
            setListening(true);
            searchInput.value = "";
            setSearchPlaceholder('Слушаю...');
        };

        recognition.onerror = (event) => {
            // типичные ошибки: 'not-allowed' (нет доступа к микрофону),
            // 'no-speech' (тишина), 'network' (сервер недоступен)
            console.warn('Ошибка распознавания:', event.error);
        };

        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript;
            setSearchPlaceholder(null);
            searchInput.value = text;
            sarchForm.submit(); // отправляем форму: получится ./search.html?q=текст
        };

        recognition.onend = () => {
            setListening(false);
            setSearchPlaceholder(null);
        };

        if (listening) {
            recognition.stop();
        } else {
            try {
                recognition.start();
            } catch (event) {
                console.warn('Ошибка распознавания:', event.error);
            }
        }
    };

    return (
        <>
            <div className="search" id="search-form-block">
                <form action="./search.html" id="searchForm" method="get">
                    <label htmlFor="site-search" className="visually-hidden">Search</label>
                    <div className="search-input-wrap">
                        <input
                            name="q"
                            type="search"
                            id="site-search"
                            className="input-with-icon voice-ready"
                            placeholder={searchPlaceholder || getElementByLang("searchForm", currentLang)}
                            aria-label="Search"
                        />
                        <button type="button"
                            id="voiceBtn"
                            onClick={voiceSearch}
                            className={`voice-button ${listening ? 'listening' : ''}`}
                            aria-label="Голосовой поиск">
                            <img
                                src={`./images/voice-button-${currentTheme}.svg`}
                                fetchPriority="high"
                                className="voice-button-icon"
                                alt={getElementByLang("searchFormVoiceBtn", currentLang) || "Voice search"}
                                title={getElementByLang("searchFormVoiceBtn", currentLang) || "Voice search"}
                            />
                        </button>
                    </div>
                    <a href="#notifications" className="notification-round-button">
                        <img
                            src={`./images/notifications-button-${currentTheme}.svg`}
                            fetchPriority="high"
                            className="notification-round-button-icon"
                            alt={getElementByLang("searchFormNotificationBtn", currentLang)}
                            title={getElementByLang("searchFormNotificationBtn", currentLang) || "Enable notifications"}
                        />
                    </a>
                </form>
            </div>
        </>
    )
}