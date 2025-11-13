import { useState, useMemo } from 'react';
export const useIntelligentSearch = (apps) => {
    const [query, setQuery] = useState('');

    const searchResults = useMemo(() => {
        const lowerQuery = query.toLowerCase().trim();

        if (!lowerQuery || !apps || !Array.isArray(apps)) {
            return [];
        }

        try {
            const validApps = apps.filter(app =>
                app && typeof app === 'object' && app.name
            );

            // Recherche sécurisée
            const results = validApps.filter(app => {
                // Nom exact
                if (app.name.toLowerCase() === lowerQuery) return true;

                // Nom partiel
                if (app.name.toLowerCase().includes(lowerQuery)) return true;

                // Mots-clés
                if (app.keywords && Array.isArray(app.keywords)) {
                    return app.keywords.some(keyword =>
                        keyword && lowerQuery.includes(keyword.toLowerCase())
                    );
                }

                return false;
            });

            return results.slice(0, 5);
        } catch (error) {
            console.error('Erreur recherche intelligente:', error);
            return [];
        }
    }, [query, apps]);

    return {
        query,
        setQuery,
        searchResults
    };
};