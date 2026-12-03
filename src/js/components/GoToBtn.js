import { getElementByLang } from '../utils/langManager';

export default function GoToBtn({ titleId, title, url, context }) {

    const handleClick = () => {
        window.location.href = url || './index.html';
    }

    return (
        <>
            <div className="show-all-button-row">
                <button className="show-all-button" type="button"
                    onClick={handleClick}
                    aria-label={title || "Main page"}>
                    {getElementByLang(titleId || "goToHomePage", context.currentLang) || title || "Main page"}
                </button>
            </div>
        </>
    )
}