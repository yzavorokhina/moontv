import { useEffect } from 'react';
import { getUrlParams } from '../utils/common.js';
import { setCurrentLang } from '../utils/langManager';

export default function CategoryCards({ db, context }) {

    useEffect(() => {
        const { setLang } = context;
        const currentLangName = setCurrentLang();
        setLang(currentLangName);
    }, []);

    const showTags = 2;


    const shortenNumber = (num) => {
        if (num >= 1000) {
            return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
        }
        return num.toString();
    }

    const renderCards = () => {
        const params = getUrlParams();
        const tagId = +params.tag || 0;
        const { currentLang } = context;

        console.log({ tagId }); // '1'

        let categories = [];
        if (tagId === 0) {
            categories = db.categoriesModel.getAll();
        } else {
            categories = db.categoriesModel.findMany(cat => cat.tags.indexOf(tagId) > -1);
        }

        console.log({ categories, beforeSort: true });

        categories = categories.sort((a, b) => {
            if (a.menuOrder > b.menuOrder) {
                return 1;
            }
            if (a.menuOrder < b.menuOrder) {
                return -1;
            }
            return 0;
        });

        console.log({ categories, afterSort: true });

        return categories.map(category => {
            const tags = db.tagsModel.findByIds(category.tags);
            const categoryLang = db.categoriesLocalizationModel.findOneByNameAndId(currentLang, category.id);

            return {
                category,
                audience: shortenNumber(category.audience),
                tags: tags.slice(0, showTags),
                categoryUrl: "./category.html?id=" + category.id,
                categoryLang,
                currentLang
            }
        });
    }
    return (
        <>
            {renderCards().map(data => (
                <div key={data.category.id} className="category-card ">
                    <a href={data.categoryUrl} className="category-link-wrapper">
                        <img className="category-img-top" src={data.category.imagePreviewUrl}
                            alt={data.categoryLang.name} />
                    </a>
                    <div className="category-labels">
                        <div className="category-live">
                            <span>&#11044;</span>
                            <div className="viewer-count">
                                <span id="viewers">{data.audience}</span>
                            </div>
                        </div>
                    </div>
                    <div className="card-body">
                        <a href={data.categoryUrl} className="category-link-wrapper">
                            <p className="category-name-info">{data.categoryLang.name}</p>
                        </a>
                        <div className="category-info-row">
                            <p>{data.categoryLang.shortDescription}</p>
                        </div>

                        <div className="tags-row" role="group" aria-label="tags-group">
                            {data.tags.map((tag) => (
                                <a key={tag.id} href={`./categories.html?tag=${tag.id}`} className="link-wrapper">
                                    <button type="button" className="button-tag">{tag.name[data.currentLang]}</button>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </>
    )
}