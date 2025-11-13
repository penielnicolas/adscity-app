import { ExternalLink, Grip, Settings, User, X } from "lucide-react";
import getCreatePostRedirectPath from "../utils/redirect";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import { intelligentSearch, logos } from "../config";
import Logo from "../components/ui/Logo";
import Avatar from "../components/ui/Avatar";
import '../styles/common/Header.scss';

const ACCOUNT_URL = process.env.REACT_APP_ACCOUNT_URL;
const ADMIN_URL = process.env.REACT_APP_ADMIN_URL;
const MODERATION_URL = process.env.REACT_APP_MODERATION_URL;

export default function Header({ currentUser, openAppsMenu }) {
    const [query, setQuery] = useState('');
    const [params, setParams] = useState('');
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showSearchBar, setShowSearchBar] = useState(false);
    const location = useLocation();
    const path = getCreatePostRedirectPath(currentUser);
    const modalRef = useRef(null);
    const headerRef = useRef(null);

    const username = `${currentUser?.firstName} ${currentUser?.lastName}`;

    const searchResults = intelligentSearch(query);

    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        setParams(urlParams.get('q') || '')
    }, [location]);

    const handleSearchResultClick = (app) => {
        window.open(app.url, '_blank');
        setQuery('');
    };

    // Fermer la modal en cliquant à l'extérieur
    useEffect(() => {
        function handleClickOutside(event) {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                setShowProfileModal(false);
            }
        }

        if (showProfileModal) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showProfileModal]);

    // Gérer l'affichage de la barre de recherche
    useEffect(() => {
        setShowSearchBar(location.pathname === '/search');
    }, [location.pathname]);


    const handleAccountClick = (e) => {
        e.preventDefault();

        // ✅ Correction 1: Vérifier le rôle de manière appropriée
        if (currentUser?.role) {
            let targetUrl = ACCOUNT_URL; // Par défaut

            // ✅ Redirection selon le rôle
            switch (currentUser.role) {
                case 'SUPER_ADMIN':
                case 'ADMIN':
                    targetUrl = ADMIN_URL;
                    break;
                case 'MODERATOR':
                    targetUrl = MODERATION_URL;
                    break;
                default:
                    targetUrl = ACCOUNT_URL;
            }

            // ✅ Ouvrir l'URL appropriée
            window.open(targetUrl, '_blank');
            setShowProfileModal(false);
        } else {
            // ✅ Fallback si pas de rôle détecté
            window.open(ACCOUNT_URL, '_blank');
            setShowProfileModal(false);
        }
    };

    const isHomePage = location.pathname === '/';
    const isSearchPage = location.pathname === '/search';

    return (
        <header
            className={`header ${isHomePage ? 'header--home' : ''} ${isSearchPage ? 'header--search' : ''}`}
            ref={headerRef}
        >
            <div className="header__content">
                {/* Top Section */}
                <div className="header__top">
                    <div className="header__brand">
                        {isSearchPage && (
                            <div className="header__logo">
                                <Logo
                                    src={logos.letterWhiteBgBlue}
                                    size="sm"
                                    alt="adscity-logo"
                                />
                            </div>
                        )}
                    </div>

                    <div className="header__actions">
                        {/* Apps Button */}
                        <button
                            onClick={openAppsMenu}
                            className="header__action-btn header__action-btn--apps"
                            aria-label="Applications AdsCity"
                        >
                            <Grip size={24} />
                        </button>

                        {/* User Menu */}
                        {currentUser ? (
                            <div className="header__user-container" ref={modalRef}>
                                <Avatar
                                    size="sm"
                                    username={username}
                                    source={currentUser?.avatar}
                                    isClickable={true}
                                    border={false}
                                    onClick={() => setShowProfileModal(!showProfileModal)}
                                />

                                {/* Profile Modal */}
                                {showProfileModal && (
                                    <div className="profile-modal">
                                        <div className="profile-modal__content">
                                            <div className="profile-modal__header">
                                                <Avatar
                                                    size="lg"
                                                    username={username}
                                                    source={currentUser?.avatar}
                                                />

                                                <span> Salut, {username} ! </span>

                                                <button className="close-btn" onClick={() => setShowProfileModal(false)}>
                                                    <X size={24} />
                                                </button>
                                            </div>

                                            <div className="profile-modal__divider"></div>

                                            <div className="profile-modal__links">
                                                <a
                                                    href={`${ACCOUNT_URL}/profile`}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        window.open(`${ACCOUNT_URL}/profile`, '_blank');
                                                        setShowProfileModal(false);
                                                    }}
                                                    className="profile-modal__link"
                                                >
                                                    <User size={18} />
                                                    <span>Mon profil</span>
                                                    <ExternalLink size={16} className="link-external" />
                                                </a>

                                                <a
                                                    href={ACCOUNT_URL}
                                                    onClick={handleAccountClick}
                                                    className="profile-modal__link"
                                                >
                                                    <Settings size={18} />
                                                    <span>Paramètres du compte</span>
                                                    <ExternalLink size={16} className="link-external" />
                                                </a>
                                            </div>

                                            <div className="profile-modal__divider"></div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="header__auth-buttons">
                                <a href={path} className="header__login-btn">
                                    <User size={18} />
                                </a>
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom Section - Search Bar for search page */}
                {isSearchPage && (
                    <div className="header__bottom">
                        <div className="header__search-full">
                            <SearchBar
                                query={query || params}
                                setQuery={setQuery}
                                currentUser={currentUser}
                                searchResults={searchResults}
                                onResultClick={handleSearchResultClick}
                            />
                        </div>
                    </div>
                )}

                {/* Compact Search Bar Toggle */}
                {showSearchBar && !isSearchPage && !isHomePage && (
                    <div className="header__search-expanded">
                        <SearchBar
                            query={query}
                            setQuery={setQuery}
                            currentUser={currentUser}
                            searchResults={searchResults}
                            onResultClick={handleSearchResultClick}
                        />
                    </div>
                )}
            </div>
        </header>
    );
};