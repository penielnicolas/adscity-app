import { Link } from "react-router-dom";
import { Globe, Shield, Users, Rocket, Heart } from "lucide-react";
import { useEffect } from "react";
import '../styles/pages/About.scss';
import { useActivityTracker } from "../hooks/useActivityTracker";

const AUTH_URL = process.env.REACT_APP_AUTH_URL;

export default function About({ currentUser }) {
    useEffect(() => {
        document.title = "About AdsCity"
    }, []);

    useActivityTracker(currentUser?.id);

    return (
        <div className="about">
            <div className="about__hero">
                <h1>AdsCity : Votre Ville Numérique Complète</h1>
                <p className="about__tagline">
                    Une plateforme unifiée où chaque service se connecte pour simplifier votre vie digitale
                </p>
            </div>

            <div className="about__content">
                {/* Vision */}
                <section className="about__section">
                    <div className="about__icon">
                        <Globe size={48} />
                    </div>
                    <h2>Notre Vision</h2>
                    <p>
                        AdsCity n'est pas simplement une application, c'est un <strong>écosystème numérique complet</strong>.
                        Nous recréons l'expérience d'une ville réelle dans l'espace digital, où chaque service essentiel
                        est interconnecté et accessible depuis un seul endroit.
                    </p>
                </section>

                {/* Le Concept */}
                <section className="about__section">
                    <div className="about__icon">
                        <Users size={48} />
                    </div>
                    <h2>Le Concept</h2>
                    <p>
                        Imaginez une ville où vous pouvez :
                    </p>
                    <div className="about__features">
                        <div className="feature">
                            <strong>📢 Publier des annonces</strong> comme dans les petites annonces locales
                        </div>
                        <div className="feature">
                            <strong>💈 Prendre rendez-vous beauté</strong> avec les professionnels près de chez vous
                        </div>
                        <div className="feature">
                            <strong>💬 Socialiser et échanger</strong> avec votre communauté
                        </div>
                        <div className="feature">
                            <strong>🚚 Organiser des livraisons</strong> entre particuliers
                        </div>
                        <div className="feature">
                            <strong>💊 Commander des produits de santé</strong> en toute sécurité
                        </div>
                        <div className="feature">
                            <strong>💳 Gérer vos paiements</strong> de manière unifiée
                        </div>
                    </div>
                    <p>
                        C'est exactement ce qu'AdsCity vous offre : <strong>une expérience urbaine complète en ligne</strong>.
                    </p>
                </section>

                {/* Nos Valeurs */}
                <section className="about__section">
                    <div className="about__icon">
                        <Shield size={48} />
                    </div>
                    <h2>Nos Valeurs Fondamentales</h2>
                    <div className="about__values">
                        <div className="value">
                            <h3>🔗 Intégration Totale</h3>
                            <p>Un seul compte, une seule identité, accès à tous les services</p>
                        </div>
                        <div className="value">
                            <h3>🛡️ Sécurité et Confiance</h3>
                            <p>Authentification centralisée et protection des données</p>
                        </div>
                        <div className="value">
                            <h3>🌐 Accessibilité</h3>
                            <p>Des services accessibles à tous, partout, tout le temps</p>
                        </div>
                        <div className="value">
                            <h3>🚀 Innovation Continue</h3>
                            <p>Amélioration constante de l'expérience utilisateur</p>
                        </div>
                    </div>
                </section>

                {/* Les Services */}
                <section className="about__section">
                    <div className="about__icon">
                        <Rocket size={48} />
                    </div>
                    <h2>Notre Écosystème de Services</h2>
                    <div className="about__services">
                        <div className="service">
                            <h4>🏠 AdsCity Ads</h4>
                            <p>Votre marché local digital pour acheter et vendre en toute confiance</p>
                        </div>
                        <div className="service">
                            <h4>💇 AdsCity Beauty</h4>
                            <p>Réservation de services beauté et bien-être avec les meilleurs professionnels</p>
                        </div>
                        <div className="service">
                            <h4>💬 AdsCity Yeli</h4>
                            <p>Messagerie communautaire pour échanger et partager</p>
                        </div>
                        <div className="service">
                            <h4>🚚 AdsCity Logis</h4>
                            <p>Plateforme de livraison collaborative et logistique entre particuliers</p>
                        </div>
                        <div className="service">
                            <h4>💊 AdsCity Pharma</h4>
                            <p>Service de commande et livraison de produits pharmaceutiques</p>
                        </div>
                        <div className="service">
                            <h4>💰 AdsCity Pay</h4>
                            <p>Solution de paiement sécurisée et portefeuille digital unifié</p>
                        </div>
                    </div>
                </section>

                {/* Notre Mission */}
                <section className="about__section">
                    <div className="about__icon">
                        <Heart size={48} />
                    </div>
                    <h2>Notre Mission</h2>
                    <p>
                        Nous œuvrons à <strong>démocratiser l'accès aux services digitaux</strong> en créant
                        une plateforme inclusive qui brise les silos entre les différentes applications.
                        Notre objectif est de rendre la vie digitale aussi fluide et naturelle que la vie réelle.
                    </p>
                    <p>
                        Chez AdsCity, nous croyons que la technologie doit <strong>simplifier la vie</strong>,
                        pas la compliquer. C'est pourquoi nous avons créé un écosystème où chaque service
                        communique avec les autres, vous offrant une expérience cohérente et sans friction.
                    </p>
                </section>

                {/* Appel à l'action */}
                <section className="about__cta">
                    <h2>Rejoignez Notre Ville Digitale</h2>
                    <p>
                        Que vous soyez un particulier cherchant à simplifier votre vie digitale,
                        un professionnel voulant développer votre activité, ou un entrepreneur
                        recherchant de nouvelles opportunités, AdsCity a une place pour vous.
                    </p>
                    <div className="about__actions">
                        <Link to={`${AUTH_URL}/create-user`} className="btn btn--primary">
                            Créer mon compte
                        </Link>
                        <Link to="/services
                        " className="btn btn--secondary">
                            Découvrir nos services
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
};
