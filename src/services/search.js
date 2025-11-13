const API_URL = process.env.REACT_APP_API_URL;

export const getPreviewResults = async (tabId, searchQuery) => {
    try {
        const response = await fetch(`${API_URL}/search/preview?tab=${tabId}&q=${encodeURIComponent(searchQuery)}`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch preview results');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching preview:', error);
        throw error;
    };
}