import { getCsrfToken, resetCsrfToken } from "./csrf";

const API_URL = process.env.REACT_APP_API_URL;

// Fonction utilitaire pour les requêtes protégées CSRF
const makeCsrfRequest = async (url, options = {}) => {
    let token;
    try {
        token = await getCsrfToken();
    } catch (error) {
        console.error('Impossible de récupérer le token CSRF:', error);
        throw new Error('CSRF token unavailable');
    }

    const config = {
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            'xsrf-token': token, // Essayez avec ce header
            'x-csrf-token': token, // Et avec cet autre
            'csrf-token': token, // Et celui-ci aussi
        },
        ...options
    };

    const response = await fetch(url, config);

    // Si CSRF invalide, reset et relance une fois
    if (response.status === 403) {
        const errorData = await response.json().catch(() => ({}));
        if (errorData.code === 'EBADCSRFTOKEN' || errorData.message?.includes('CSRF')) {
            console.warn('CSRF token invalide, régénération...');
            resetCsrfToken();
            token = await getCsrfToken();

            config.headers['xsrf-token'] = token;
            config.headers['x-csrf-token'] = token;
            config.headers['csrf-token'] = token;

            return await fetch(url, config);
        }
    }

    return response;
};

export const getUserSearchHistory = async () => {
    try {
        const response = await fetch(`${API_URL}/account/users/search/history`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to get user search history');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error);
    }
};

export const saveUserSearchHistory = async (query) => {
    try {
        const response = await makeCsrfRequest(`${API_URL}/account/users/search/history`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query })
        });

        if (!response.ok) {
            throw new Error('Failed to save user search history');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error);
    }
};

export const clearSearchHistory = async () => {
    const response = await fetch(`${API_URL}/account/users/search/history`, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        }
    });

    if (!response.ok) {
        throw new Error('Failed to clear search history');
    }

    return await response.json();
};

export const removeSearchHistoryItem = async (query) => {
    const response = await fetch(`${API_URL}/account/users/search/history/item`, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query })
    });

    if (!response.ok) {
        throw new Error('Failed to remove search item');
    }

    return await response.json();
};


export const trackPageView = async (pageData, technicalData = {}) => {
    try {
        // Requête simple sans gestion d'erreur complexe
        await fetch(`${API_URL}/account/users/activity/track`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ pageData, technicalData })
        });

        // Pas de .ok check pour ne pas bloquer
    } catch (error) {
        // Silence is golden - ne pas perturber l'UX
        console.log('Activity tracking failed (non-critical)');
    }
};

export const getUserActivities = async (userId) => {
    try {
        const response = await fetch(`${API_URL}/account/users/${userId}/activity`, {
            method: 'GET',
            credentials: 'include',
        });

        if (!response.ok) throw new Error('Failed to fetch activities');

        const data = await response.json();
        return data.activities || [];
    } catch (error) {
        console.error('Error fetching activities:', error);
        return [];
    }
};

export const deleteUserActivity = async (userId, activityId) => {
    try {
        const response = await fetch(`${API_URL}/account/users/${userId}/activity/${activityId}`, {
            method: 'DELETE',
            credentials: 'include',
        });
        if (!response.ok) throw new Error('Failed to delete activity');
        return true;
    } catch (error) {
        console.error('Error deleting activity:', error);
        return false;
    }
};

export const clearUserActivities = async (userId) => {
    try {
        const response = await fetch(`${API_URL}/account/users/${userId}/activity/clear`, {
            method: 'DELETE',
            credentials: 'include',
        });
        if (!response.ok) throw new Error('Failed to clear activities');
        return true;
    } catch (error) {
        console.error('Error clearing activities:', error);
        return false;
    }
};
