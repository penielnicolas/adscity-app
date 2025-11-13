const AUTH_URL = process.env.REACT_APP_AUTH_URL;
const ACCOUNT_URL = process.env.REACT_APP_ACCOUNT_URL;

const getCreatePostRedirectPath = (user) => {
    const NEXT_PATH = ACCOUNT_URL;
    const NEXT_PARAM = encodeURIComponent(NEXT_PATH); // ✅ sécurisation

    if (!user) {
        return `${AUTH_URL}/signin?next=${NEXT_PARAM}`;
    }

    if (!user.emailVerified) {
        return `${AUTH_URL}/verify-email?next=${NEXT_PARAM}`;
    }

    if (!user.isActive) {
        return `${AUTH_URL}/verify-account?next=${NEXT_PARAM}`;
    }

    return NEXT_PATH;
};

export default getCreatePostRedirectPath;