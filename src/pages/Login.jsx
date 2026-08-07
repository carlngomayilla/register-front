import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "./Login.css";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const response = await api.post("/auth/login", {
                username: username.trim(),
                password: password
            });

            console.log(
                "Utilisateur connecté :",
                response.data.user
            );

            setMessage("Connexion réussie.");

            // Redirection après connexion
            navigate("/dashboard");

        } catch (error) {
            console.error(
                "Erreur login :",
                error.response?.data || error.message
            );

            setMessage(
                error.response?.data?.message ||
                "Erreur de connexion"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-decoration decoration-one"></div>
            <div className="login-decoration decoration-two"></div>

            <div className="login-container">

                {/* PARTIE GAUCHE */}
                <section className="login-presentation">

                    <div className="brand">

                        <div className="brand-icon">
                            IITG
                        </div>

                        <div>
                            <h2>Registre de Cours</h2>
                            <span>IITG</span>
                        </div>

                    </div>

                    <div className="presentation-content">

                        <span className="presentation-badge">
                            Plateforme pédagogique
                        </span>

                        <h1>
                            Gérez simplement votre
                            <span>
                                {" "}registre d'heures de cours.
                            </span>
                        </h1>

                        <p>
                            Enregistrez vos séances, suivez les heures
                            effectuées et consultez votre historique
                            depuis une interface unique.
                        </p>

                        <div className="features">

                            <div className="feature">

                                <div className="feature-icon">
                                    ✓
                                </div>

                                <div>
                                    <strong>
                                        Suivi des cours
                                    </strong>

                                    <span>
                                        Consultez toutes vos séances
                                        enregistrées.
                                    </span>
                                </div>

                            </div>


                            <div className="feature">

                                <div className="feature-icon">
                                    ✓
                                </div>

                                <div>
                                    <strong>
                                        Gestion des heures
                                    </strong>

                                    <span>
                                        Suivez facilement le volume
                                        horaire réalisé.
                                    </span>
                                </div>

                            </div>


                            <div className="feature">

                                <div className="feature-icon">
                                    ✓
                                </div>

                                <div>
                                    <strong>
                                        Accès sécurisé
                                    </strong>

                                    <span>
                                        Chaque utilisateur accède
                                        uniquement aux informations
                                        autorisées.
                                    </span>
                                </div>

                            </div>

                        </div>

                    </div>

                    <p className="presentation-footer">
                        IITG — Institut International de Technologie
                        et de Gestion
                    </p>

                </section>


                {/* PARTIE DROITE */}
                <section className="login-form-section">

                    <div className="login-card">

                        <div className="mobile-brand">

                            <div className="brand-icon">
                                R
                            </div>

                            <strong>
                                Registre de Cours
                            </strong>

                        </div>


                        <div className="login-header">

                            <span className="welcome-label">
                                Bienvenue
                            </span>

                            <h2>
                                Connexion
                            </h2>

                            <p>
                                Connectez-vous pour accéder à votre
                                registre.
                            </p>

                        </div>


                        <form onSubmit={handleSubmit}>

                            {/* USERNAME */}
                            <div className="form-group">

                                <label htmlFor="username">
                                    Nom d'utilisateur
                                </label>

                                <div className="input-wrapper">

                                    <span className="input-icon">
                                        
                                    </span>

                                    <input
                                        id="username"
                                        type="text"
                                        placeholder="Entrez votre nom d'utilisateur"
                                        value={username}
                                        onChange={(e) =>
                                            setUsername(e.target.value)
                                        }
                                        autoComplete="username"
                                        required
                                    />

                                </div>

                            </div>


                            {/* PASSWORD */}
                            <div className="form-group">

                                <label htmlFor="password">
                                    Mot de passe
                                </label>

                                <div className="input-wrapper">

                                    <span className="input-icon">
                                        
                                    </span>

                                    <input
                                        id="password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Entrez votre mot de passe"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >
                                        {showPassword
                                            ? "Masquer"
                                            : "Afficher"}
                                    </button>

                                </div>

                            </div>


                            {/* MESSAGE */}
                            {message && (
                                <div
                                    className={
                                        message ===
                                        "Connexion réussie."
                                            ? "message success-message"
                                            : "message error-message"
                                    }
                                >
                                    {message}
                                </div>
                            )}


                            {/* BUTTON */}
                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >
                                {loading
                                    ? "Connexion en cours..."
                                    : "Se connecter"}
                            </button>

                        </form>


                        <div className="security-info">
                            <span></span>
                            Connexion sécurisée
                        </div>

                    </div>

                </section>

            </div>

        </div>
    );
}

export default Login;