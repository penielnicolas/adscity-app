const API_URL = process.env.REACT_APP_API_URL;

export const whoami = async () => {

    const resp = await fetch(`${API_URL}/auth/whoami`, {
        method: 'GET',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!resp.ok) {
        throw new Error("Failed to get currentUser");
    }

    const data = await resp.json();

    return data;
};