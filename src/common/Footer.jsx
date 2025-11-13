import { Link } from "react-router-dom";
import "../styles/common/Footer.scss";

const POLICIES_URL = process.env.REACT_APP_POLICIES_URL;
const SUPPORT_HELP= process.env.REACT_APP_SUPPORT_URL;

export default function Footer() {
    const startYear = 2024;
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer__links">
                <Link to="/about">À propos</Link>
                <a href={`${POLICIES_URL}/privacy`}>Confidentialité</a>
                <a href={`${POLICIES_URL}/terms`}>Conditions</a>
                <a href={`${SUPPORT_HELP}`}>Aide</a>
            </div>

            <span className="footer__copy">
                © {startYear === currentYear ? currentYear : `${startYear}–${currentYear}`} AdsCity Corporation. Tous droits réservés
            </span>
        </footer>
    );
}