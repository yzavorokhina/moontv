import { getElementByLang } from '../utils/langManager';

export default function Footer({ context }) {

    return (
        <>
            <footer className="site-footer" id="react-footer">
                <div className='footer-container'>
                    <div className="footer-legal">
                        <span> {getElementByLang("footerLegal1", context.currentLang)} </span>
                        <span> {getElementByLang("footerLegal2", context.currentLang)} </span>
                        <span> {getElementByLang("footerLegal3", context.currentLang)} </span>
                        <span> {getElementByLang("footerLegal4", context.currentLang)} </span>
                    </div>

                    <div className="footer-menu">
                        <a href="#">{getElementByLang("footerMenu1", context.currentLang)} </a>
                        <a href="#">{getElementByLang("footerMenu2", context.currentLang)} </a>
                        <a href="#">{getElementByLang("footerMenu3", context.currentLang)} </a>
                        <a href="#">{getElementByLang("footerMenu4", context.currentLang)} </a>
                        <a href="#">{getElementByLang("footerMenu5", context.currentLang)} </a>
                    </div>
                    <hr className="horizontal-separator" />
                </div>
            </footer>
        </>
    );
}