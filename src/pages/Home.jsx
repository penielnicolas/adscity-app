import { useState } from "react";
import { apps } from "../config";
import SearchBar from "../components/SearchBar";
import AppsModal from "../components/AppsModal";
import { useIntelligentSearch } from "../hooks/useIntelligentSearch";
import { useActivityTracker } from "../hooks/useActivityTracker";
import '../styles/pages/Home.scss';

export default function Home({ currentUser }) {
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const { query, setQuery, searchResults } = useIntelligentSearch(apps);

    useActivityTracker(currentUser?.id);

    const handleSearchResultClick = (app) => {
        window.open(app.url, '_blank');
        setQuery('');
    };

    const handleSearchFocus = () => {
        setIsSearchFocused(true);
    };

    const handleSearchBlur = () => {
        setIsSearchFocused(false);
    };
    return (
        <div className="home">
            <div className="home__background">
                <div className="home__gradient"></div>
            </div>

            <div className="home__content">
                <div className="home__hero">
                    <div className="home__logo-container">
                        <img
                            src={require('../assets/icons/white-no-bg.png')}
                            alt="AdsCity"
                            className="home__logo"
                        />
                    </div>

                    <div className="home__text-content">
                        <p className="home__tagline">
                            Une ville numérique où tout se connecte 🌐
                        </p>
                    </div>
                </div>

                <div className={`home__search-container ${isSearchFocused ? 'focused' : ''}`}>
                    <SearchBar
                        query={query}
                        setQuery={setQuery}
                        currentUser={currentUser}
                        searchResults={searchResults}
                        onResultClick={handleSearchResultClick}
                        onFocus={handleSearchFocus}
                        onBlur={handleSearchBlur}
                    />
                </div>

                <AppsModal
                    apps={apps}
                    isOpen={isOpen}
                    onClose={() => setIsOpen(!isOpen)}
                />
            </div>
        </div>
    );
};
