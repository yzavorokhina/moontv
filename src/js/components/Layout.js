import Footer from "./Footer";
import Header from "./Header";
import HorizontalMenu from "./HorizontalMenu";
import VerticalMenu from "./VerticalMenu";
import NotificationAdvertisement from "./NotificationAdvertisement";

export default function Layout(props) {

    const showFooter = props.showFooter === undefined ? true : props.showFooter;
    const showHorizontalMenu = props.showHorizontalMenu === undefined ? true : props.showHorizontalMenu;
    const { db, children, pageId, context } = props;
    const { currentTheme, setTheme, currentLang, setLang } = context;

    return (
        <>
            <div id="box5" className="page">
                <Header currentTheme={currentTheme} setTheme={setTheme} currentLang={currentLang} setLang={setLang} context={context} />

                <main id="box4">
                    <div id="box3" className="vertical-blocks">
                        <VerticalMenu db={db} context={context} />
                        <div id="MainOfTheMain" className="main-of-the-main">
                            <div id="box1" className="horizontal-blocks">
                                <div id="box2" className="main-screen-block">
                                    {showHorizontalMenu &&
                                        <HorizontalMenu db={db} currentTheme={currentTheme} currentLang={currentLang} pageId={pageId} context={context}/>
                                    }
                                    {children}
                                </div>
                            </div>
                        </div>
                    </div>
                    <NotificationAdvertisement context={context} />
                </main>
                {showFooter &&
                    <Footer context={context} />
                }
            </div>
        </>
    );
}