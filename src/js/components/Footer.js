import { getElementByLang } from '../utils/langManager';

export default function Footer({ context }) {

    return (
        <>
            <footer className="site-footer" id="react-footer">
                <div className='footer-container'>
                    <div className="footer-legal">
                        <span> {getElementByLang("footerLegal1", context.currentLang) || "©2025 ООО MoonTV"} </span>
                        <span> {getElementByLang("footerLegal2", context.currentLang) || "All rights reserved."} </span>
                        <span> {getElementByLang("footerLegal3", context.currentLang) || "All trademarks are"} </span>
                        <span> {getElementByLang("footerLegal4", context.currentLang) || "owned by their owners."} </span>
                    </div>
                    <div className="footer-menu">
                        <a href="#">{getElementByLang("footerMenu1", context.currentLang) || "User agreement"} </a>
                        <a href="#">{getElementByLang("footerMenu2", context.currentLang) || "Privacy policy"} </a>
                        <a href="#">{getElementByLang("footerMenu3", context.currentLang) || "Recommender technologies"} </a>
                        <a href="#">{getElementByLang("footerMenu4", context.currentLang) || "Company information"} </a>
                        <a href="#">{getElementByLang("footerMenu5", context.currentLang) || "Technical support"} </a>

                    </div>
                    <hr className="horizontal-separator" />
                </div>
            </footer>
        </>
    );
}