import { Link } from "react-router-dom";
import {
    ShoppingBag,
    Scissors,
    MessageCircle,
    Truck,
    Heart,
    CreditCard,
    Users,
    Shield,
    Zap,
    Globe,
    ArrowRight
} from "lucide-react";
import '../styles/pages/Products.scss';
import { useEffect } from "react";
import { useActivityTracker } from "../hooks/useActivityTracker";

const AUTH_URL = process.env.REACT_APP_AUTH_URL;

const services = [
    {
        icon: <ShoppingBag size={32} />,
        name: "AdsCity Ads",
        tagline: "Votre marché local digital",
        description: "Plateforme de petites annonces pour acheter et vendre en toute confiance. Trouvez tout ce dont vous avez besoin près de chez vous.",
        features: [
            "📸 Publication d'annonces avec photos",
            "🔍 Recherche géolocalisée",
            "⭐ Système d'évaluation et avis",
            "💬 Messagerie intégrée",
            "🛡️ Profils vérifiés"
        ],
        url: process.env.REACT_APP_ADS_URL,
        color: "#0066cc",
        stats: "10K+ annonces actives"
    },
    {
        icon: <Scissors size={32} />,
        name: "AdsCity Beauty",
        tagline: "Rendez-vous beauté simplifiés",
        description: "Prenez rendez-vous avec les meilleurs professionnels de beauté et bien-être de votre région.",
        features: [
            "📅 Réservation en ligne 24/7",
            "💇 Profils de professionnels vérifiés",
            "⭐ Avis et recommandations",
            "💰 Prix transparents",
            "🔔 Rappels automatiques"
        ],
        url: process.env.REACT_APP_BEAUTY_URL,
        color: "#e91e63",
        stats: "500+ professionnels"
    },
    {
        icon: <MessageCircle size={32} />,
        name: "AdsCity Yeli",
        tagline: "Votre réseau social local",
        description: "Connectez-vous avec votre communauté, partagez des moments et découvrez ce qui se passe près de chez vous.",
        features: [
            "👥 Groupes de quartier",
            "📱 Partage photos et vidéos",
            "🗨️ Messagerie instantanée",
            "📢 Événements locaux",
            "🤝 Rencontres communautaires"
        ],
        url: process.env.REACT_APP_SOCIAL_URL,
        color: "#00bcd4",
        stats: "5K+ utilisateurs actifs"
    },
    {
        icon: <Truck size={32} />,
        name: "AdsCity Logis",
        tagline: "Logistique collaborative",
        description: "Service de livraison entre particuliers et solutions logistiques locales.",
        features: [
            "🚚 Livraison de colis",
            "🧳 Déménagement entre particuliers",
            "📦 Stockage collaboratif",
            "💰 Économique et écologique",
            "📍 Suivi en temps réel"
        ],
        url: process.env.REACT_APP_LOGISTICS_URL,
        color: "#ff9800",
        stats: "1K+ livraisons/mois"
    },
    {
        icon: <Heart size={32} />,
        name: "AdsCity Pharma",
        tagline: "Santé et bien-accessible",
        description: "Commande et livraison de produits pharmaceutiques et de bien-être en toute sécurité.",
        features: [
            "💊 Commandes de médicaments",
            "🏥 Ordonnances dématérialisées",
            "🚚 Livraison rapide",
            "🔒 Données de santé sécurisées",
            "👨‍⚕️ Conseils professionnels"
        ],
        url: process.env.REACT_APP_PHARMA_URL,
        color: "#4caf50",
        stats: "100+ pharmacies partenaires"
    },
    {
        icon: <CreditCard size={32} />,
        name: "AdsCity Pay",
        tagline: "Paiements sécurisés unifiés",
        description: "Solution de paiement intégrée pour toutes vos transactions sur l'écosystème AdsCity.",
        features: [
            "💳 Portefeuille digital",
            "🔐 Transactions sécurisées",
            "🤝 Paiements entre particuliers",
            "📊 Historique des transactions",
            "🛡️ Assurance de protection"
        ],
        url: process.env.REACT_APP_PAY_URL,
        color: "#9c27b0",
        stats: "Paiements 100% sécurisés"
    }
];

const values = [
    {
        icon: <Shield size={48} />,
        title: "Sécurité Maximale",
        description: "Toutes nos plateformes utilisent l'authentification unifiée et le chiffrement de bout en bout."
    },
    {
        icon: <Globe size={48} />,
        title: "Écosystème Intégré",
        description: "Un seul compte vous donne accès à tous les services, avec des données synchronisées."
    },
    {
        icon: <Zap size={48} />,
        title: "Innovation Continue",
        description: "Nous améliorons constamment nos services basés sur vos retours et les nouvelles technologies."
    },
    {
        icon: <Users size={48} />,
        title: "Communauté First",
        description: "Chaque service est conçu pour renforcer les connexions et l'entraide locale."
    }
];

export default function Products({ currentUser }) {
    useEffect(() => {
        document.title = "Produits et services AdsCity"
    }, []);

    useActivityTracker(currentUser?.id);

    const handleServiceClick = (url) => {
        window.open(url, '_blank');
    };

    return (
        <div className="services">
            {/* Hero Section */}
            <section id="services" className="services-hero">
                <div className="services-hero__content">
                    <h1>L'Écosystème AdsCity</h1>
                    <p className="services-hero__tagline">
                        Découvrez tous nos services conçus pour simplifier votre vie digitale
                        et connecter votre communauté
                    </p>
                    <div className="services-hero__stats">
                        <div className="stat">
                            <span className="stat__number">50K+</span>
                            <span className="stat__label">Utilisateurs</span>
                        </div>
                        <div className="stat">
                            <span className="stat__number">10+</span>
                            <span className="stat__label">Produits</span>
                        </div>
                        <div className="stat">
                            <span className="stat__number">100+</span>
                            <span className="stat__label">Villes</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="services-grid">
                <div className="container">
                    <h2>Nos Services</h2>
                    <p className="section-subtitle">
                        Une suite complète d'applications interconnectées pour répondre à tous vos besoins
                    </p>

                    <div className="services-grid__content">
                        {services.map((service, index) => (
                            <div
                                key={service.name}
                                className="service-card"
                                style={{ '--accent-color': service.color }}
                                onClick={() => handleServiceClick(service.url)}
                            >
                                <div className="service-card__header">
                                    <div
                                        className="service-card__icon"
                                        style={{ backgroundColor: service.color }}
                                    >
                                        {service.icon}
                                    </div>
                                    <div className="service-card__info">
                                        <h3>{service.name}</h3>
                                        <p className="service-card__tagline">{service.tagline}</p>
                                    </div>
                                </div>

                                <p className="service-card__description">
                                    {service.description}
                                </p>

                                <div className="service-card__features">
                                    {service.features.map((feature, idx) => (
                                        <div key={idx} className="feature">
                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                <div className="service-card__footer">
                                    <span className="service-card__stats">
                                        {service.stats}
                                    </span>
                                    <button className="service-card__cta">
                                        Découvrir <ArrowRight size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section">
                <div className="container">
                    <h2>Pourquoi Choisir AdsCity ?</h2>
                    <div className="values-grid">
                        {values.map((value, index) => (
                            <div key={value.title} className="value-card">
                                <div className="value-card__icon">
                                    {value.icon}
                                </div>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Integration Section */}
            <section className="integration-section">
                <div className="container">
                    <div className="integration-content">
                        <div className="integration-text">
                            <h2>Un Écosystème Complètement Intégré</h2>
                            <p>
                                AdsCity n'est pas une simple collection d'applications, mais un véritable
                                écosystème où chaque service communique avec les autres pour vous offrir
                                une expérience unique et cohérente.
                            </p>
                            <div className="integration-features">
                                <div className="integration-feature">
                                    <strong>🔐 Authentification Unique</strong>
                                    <span>Un compte pour tous les services</span>
                                </div>
                                <div className="integration-feature">
                                    <strong>💳 Paiements Unifiés</strong>
                                    <span>Un portefeuille pour toutes vos transactions</span>
                                </div>
                                <div className="integration-feature">
                                    <strong>📱 Expérience Cohérente</strong>
                                    <span>Même interface, mêmes standards de qualité</span>
                                </div>
                                <div className="integration-feature">
                                    <strong>🔗 Données Synchronisées</strong>
                                    <span>Vos informations disponibles partout</span>
                                </div>
                            </div>
                        </div>
                        <div className="integration-visual">
                            <div className="ecosystem-circle">
                                <div className="center-node">
                                    <Users size={32} />
                                    <span>Votre Compte</span>
                                </div>
                                {services.slice(0, 6).map((service, index) => (
                                    <div
                                        key={service.name}
                                        className="service-node"
                                        style={{
                                            '--angle': `${index * 60}deg`,
                                            '--color': service.color
                                        }}
                                    >
                                        <div className="node-icon">
                                            {service.icon}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="services-cta">
                <div className="container">
                    <h2>Prêt à Rejoindre l'Écosystème ?</h2>
                    <p>
                        Créez votre compte dès maintenant et découvrez comment AdsCity peut transformer
                        votre expérience digitale.
                    </p>
                    <div className="cta-buttons">
                        <Link to={`${AUTH_URL}/create-user`} className="btn btn--primary">
                            Créer mon compte gratuit
                        </Link>
                        <Link to="/about" className="btn btn--secondary">
                            En savoir plus
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};
