import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import '../styles/components/AppsModal.scss';

export default function AppsModal({ apps, isOpen, onClose }) {
    // Fermer avec la touche Escape
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    // Empêcher la fermeture en cliquant sur le contenu
    const handleContentClick = (e) => {
        e.stopPropagation();
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={handleContentClick}>
                {/* Header */}
                <div className="modal-header">
                    <div className="modal-title">
                        <h2>Nos Applications</h2>
                        <p>Accédez à tous les services AdsCity</p>
                    </div>
                    <button className="close-button" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                {/* Body */}
                <div className="modal-body">
                    <div className="apps-grid">
                        {apps.map((app, index) => (
                            <a
                                key={app.name}
                                href={app.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="app-card"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="app-icon">
                                    <span className="icon-emoji">{app.icon}</span>
                                    <div className="app-badge">
                                        <ExternalLink size={14} />
                                    </div>
                                </div>
                                <div className="app-info">
                                    <h3 className="app-name">{app.name}</h3>
                                    <p className="app-description">{app.description}</p>
                                </div>
                                <div className="app-arrow">
                                    <ExternalLink size={16} />
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="modal-footer">
                    <p className="help-text">
                        💡 Ces applications s'ouvrent dans de nouveaux onglets
                    </p>
                </div>
            </div>
        </div>
    );
};
