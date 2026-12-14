import GoToBtn from "./GoToBtn";
import Layout from "./Layout";
import SearchCards from './SearchCards';
import { getUrlParams } from '../utils/common';
import { getCurrentLang, getElementByLang } from '../utils/langManager';

export default function SearchPage({ db, showAll, context }) {

    const params = getUrlParams();
    console.log({ params }); // '1'

    const search = params.q;
    const currentLang = getCurrentLang();

    let streams = [];
    let streamsMap = new Map()

    if (search) {
        const searchWords = search.split(/\s+/, 10);

        console.log({ SearchPage: 1, search, searchWords });

        for (const searchWord of searchWords) {
            const channels = db.channelsModel.findByNamesRegex(['name', 'title', 'description'], searchWord);
            const channelsIds = channels.map(channel => channel.id);

            streams.push(...db.streamsModel.findByName('channelId', channelsIds));

            const categories = db.categoriesModel.findByNamesRegex(['name', 'description'], searchWord);
            const categoriesIds = categories.map(cat => cat.id);

            streams.push(...db.streamsModel.findByName('categoryId', categoriesIds));

            streams.push(...db.streamsModel.findByNamesRegex(['title', 'description'], searchWord));

            for (const stream of streams) {
                streamsMap.set(stream.id, stream);
            }

            streams = [...streamsMap.values()];

            console.log({ SearchPage: 1, channels, categories, streams, f: streams.length > 0, currentLang });
        }

    }

    return (
        <>
            <Layout db={db} context={context} >
                <div className="search-result">
                    <div className="search-result-title">
                        <h2>{getElementByLang("searchResult", currentLang) || "Search result:"}</h2>
                        <br />
                        <h3>{search}</h3>
                    </div>
                    <p>{getElementByLang("searchResultCount", context.currentLang) || "Total found:"} {streams.length || 0}</p>
                    <div className={streams.length > 0 ? "notFound invisible" : "notFound"}>
                        <span>{getElementByLang("searchResultDescription", currentLang) || "Search result:"}</span>
                        <div id="icon-streams-not-found"> &#9729; &#9729; &#9729; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &#9729; &#9729; &#9729;</div>
                    </div>
                    <div className="search-result-container">
                        <div className="channels-row" id="search_result">
                            <SearchCards db={db} streams={streams} showAll={showAll} />
                        </div>

                        <div className="show-all-link divider-container">
                            <div className="divider-line"></div>
                            <button className="divider-button">
                                <a href='./categories.html' className="arrowed">
                                    {getElementByLang("searchShowAll", context.currentLang) || "Show all categories"}
                                    {/* <!-- License: MIT. Made by Shopify: https://github.com/Shopify/polaris --> */}
                                    <svg className="show-all-arrow" width="24px" height="24px" viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.707 9.293l-5-5a.999.999 0 10-1.414 1.414L14.586 9H3a1 1 0 100 2h11.586l-3.293 3.293a.999.999 0 101.414 1.414l5-5a.999.999 0 000-1.414z"
                                            fill="#CECED6" />
                                    </svg>
                                </a>
                            </button>
                            <div className="divider-line"></div>
                        </div>
                    </div>
                    <GoToBtn context={context} />
                </div>
            </Layout>
        </>
    );
}