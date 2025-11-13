import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getPreviewResults } from "../services/search";
import { useActivityTracker } from "../hooks/useActivityTracker";
import '../styles/pages/SearchResults.scss';
import Loading from "../components/ui/Loading";

export default function SearchResults({ currentUser }) {
    const [activeTab, setActiveTab] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const location = useLocation();

    useActivityTracker(currentUser?.id);

    const tabs = [
        { id: 'all', name: 'Tous', domain: 'adscity.net' },
        { id: 'ads', name: 'Annonces', domain: 'ads.adscity.net' },
        { id: 'beauty', name: 'Beauté', domain: 'beauty.adscity.net' },
        { id: 'pharma', name: 'Pharma', domain: 'pharma.adscity.net' },
        { id: 'housing', name: 'Logis', domain: 'housing.adscity.net' },
        { id: 'jobs', name: 'Emplois', domain: 'jobs.adscity.net' },
        { id: 'market', name: 'Marché', domain: 'market.adscity.net' }
    ];

    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        setSearchQuery(urlParams.get('q') || '');
    }, [location]);

    const getTabContent = () => {
        const currentTab = tabs.find(tab => tab.id === activeTab);

        // Déterminer l'URL de base selon l'onglet
        let baseUrl;
        let seeAllText;

        if (activeTab === 'all') {
            // Pour "Tous", rediriger vers la recherche globale
            baseUrl = process.env.NODE_ENV === 'development'
                ? 'http://localhost:3000'
                : 'https://adscity.net';
            seeAllText = 'Voir tous les résultats sur adscity.net';
        } else {
            // Pour les onglets spécifiques
            baseUrl = process.env.NODE_ENV === 'development'
                ? 'http://localhost:3000'
                : `https://${currentTab?.domain}`;
            seeAllText = `Voir tous les résultats sur ${currentTab?.domain}`;
        }

        return (
            <div className="tab-content">
                <div className="tab-header">
                    <h2>
                        {activeTab === 'all'
                            ? `Résultats pour "${searchQuery}" dans tous les domaines`
                            : `Résultats pour "${searchQuery}" dans ${currentTab?.name}`
                        }
                    </h2>
                    <a
                        href={`${baseUrl}/search?q=${encodeURIComponent(searchQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="see-all-link"
                    >
                        {seeAllText} →
                    </a>
                </div>

                {/* Contenu spécifique au sous-domaine */}
                <div className="results-preview">
                    <SearchResultsPreview
                        tab={activeTab}
                        query={searchQuery}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="search-results-page">
            <div className="tabs-container">
                <div className="tabs-header">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.name}
                        </button>
                    ))}
                </div>

                <div className="tabs-content">
                    {getTabContent()}
                </div>
            </div>
        </div>
    );
};

// Composant de prévisualisation des résultats
const SearchResultsPreview = ({ tab, query }) => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPreviewResults(tab, query);
    }, [tab, query]);

    const fetchPreviewResults = async (tabId, searchQuery) => {
        setLoading(true);
        try {
            const response = await getPreviewResults(tabId, searchQuery);

            setResults(response.results || []);
        } catch (error) {
            console.error('Error fetching preview:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loading />;

    return (
        <div className="preview-results">
            {results.length > 0 ? (
                results.map((result, index) => (
                    <div key={index} className="preview-item">
                        <h4>{result.title}</h4>
                        <p>{result.description}</p>
                        <span className="preview-source">{result.source}</span>
                    </div>
                ))
            ) : (
                <div className="no-results">
                    Aucun résultat trouvé dans {tab}
                </div>
            )}
        </div>
    );
};
