import { useEffect, useRef, useState } from 'react';
import { Clock, Search, X } from 'lucide-react';
import { 
    clearSearchHistory, 
    getUserSearchHistory, 
    removeSearchHistoryItem, 
    saveUserSearchHistory 
} from '../services/users';
import '../styles/components/SearchBar.scss';

export default function SearchBar({ currentUser, query, setQuery }) {
    const [showHistory, setShowHistory] = useState(false);
    const [searchHistory, setSearchHistory] = useState([]);

    const searchRef = useRef(null);

    // Charger l'historique au montage
    useEffect(() => {
        // Si User est authentifié
        if (currentUser) {
            // Charger son historique de recherches
            loadSearchHistory();
        }
    }, [currentUser]);

    // Fermer l'historique en cliquant dehors
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowHistory(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const loadSearchHistory = async () => {
        try {
            const resp = await getUserSearchHistory();
            if (resp.success) {
                setSearchHistory(resp.data);
            }
        } catch (error) {
            console.error('Erreur chargement historique:', error);
        }
    };

    // Sauvegarde de l'historisque seulement lorsque User est authentifié
    const saveSearchToHistory = async (searchQuery) => {
        if (!currentUser || !searchQuery.trim()) return;

        try {
            await saveUserSearchHistory(searchQuery);

            // Mettre à jour l'historique local
            const newHistory = [searchQuery, ...searchHistory.filter(item => item !== searchQuery)].slice(0, 10);
            setSearchHistory(newHistory);
        } catch (error) {
            console.error('Erreur sauvegarde historique:', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            saveSearchToHistory(query);
            // Redirection vers la page de résultats
            window.location.href = `/search?q=${encodeURIComponent(query)}`;
        }
    };

    const handleHistoryClick = (historyItem) => {
        setQuery(historyItem);
        setShowHistory(false);
        saveSearchToHistory(historyItem);
        window.location.href = `/search?q=${encodeURIComponent(historyItem)}`;
    };

    const handleClearHistory = async () => {
        if (!currentUser) return;

        try {
            await clearSearchHistory();
            setSearchHistory([]);
            setShowHistory(false);
        } catch (error) {
            console.error('Erreur suppression historique:', error);
        }
    };

    const handleRemoveHistoryItem = async (itemToRemove) => {
        if (!currentUser) return;

        try {
            const response = await removeSearchHistoryItem(itemToRemove);

            if (response.success) {
                setSearchHistory(prev => prev.filter(item => item !== itemToRemove));
                // Si l'historique devient vide, fermer le dropdown
                if (searchHistory.length === 1) {
                    setShowHistory(false);
                }
            } else {
                console.error('Erreur du serveur:', response.message);
            }
        } catch (error) {
            console.error('Erreur réseau:', error);
            // Vous pourriez afficher une notification à l'utilisateur ici
        }
    };

    return (
        <div className="searchbar" ref={searchRef}>
            <form onSubmit={handleSearch} className="searchbar__container">
                <div className="form-group">
                    <div className="input-wrapper">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => setShowHistory(true)}
                            placeholder="Rechercher un service AdsCity..."
                            className="input"
                        />
                        {query && (
                            <button
                                type="button"
                                className="clear-button"
                                onClick={() => setQuery('')}
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                    <button type="submit" className="search-button">
                        <Search size={20} />
                        <span className="search-text">Rechercher</span>
                    </button>
                </div>

                {showHistory && searchHistory.length > 0 && (
                    <div className="search-history-dropdown">
                        <div className="history-header">
                            <span className="history-title">Recherches récentes</span>
                            <button
                                className="clear-all-button"
                                onClick={handleClearHistory}
                            >
                                Tout effacer
                            </button>
                        </div>
                        <div className="history-list">
                            {searchHistory.map((item, index) => (
                                <div
                                    key={index}
                                    className="history-item"
                                    onClick={() => handleHistoryClick(item)}
                                >
                                    <div className="history-content">
                                        <Clock className="history-icon" size={16} />
                                        <span className="history-text">{item}</span>
                                    </div>
                                    <button
                                        className="clear-item-button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleRemoveHistoryItem(item);
                                        }}
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
};