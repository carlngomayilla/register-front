import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();

    const [registres, setRegistres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const [form, setForm] = useState({
        nom_cours: "",
        description_cours: "",
        date_cours: "",
        nombre_heures_ecoulees: ""
    });

    const [editingId, setEditingId] = useState(null);

    // ============================================
    // CHARGER LES REGISTRES
    // ============================================

    const loadRegistres = async () => {
        try {
            setLoading(true);

            const response = await api.get("/api/registres");

            setRegistres(response.data.data || []);
            setMessage("");

        } catch (error) {
            console.error(error);

            if (error.response?.status === 401) {
                navigate("/login");
                return;
            }

            setMessage(
                error.response?.data?.message ||
                "Impossible de charger les registres."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRegistres();
    }, []);


    // ============================================
    // FORMULAIRE
    // ============================================

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };


    // ============================================
    // AJOUTER / MODIFIER
    // ============================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...form,
                nombre_heures_ecoulees:
                    Number(form.nombre_heures_ecoulees)
            };

            if (editingId) {
                await api.put(
                    `/api/registres/${editingId}`,
                    data
                );

                setMessage("Cours modifié avec succès.");
            } else {
                await api.post(
                    "/api/registres",
                    data
                );

                setMessage("Cours ajouté avec succès.");
            }

            setForm({
                nom_cours: "",
                description_cours: "",
                date_cours: "",
                nombre_heures_ecoulees: ""
            });

            setEditingId(null);

            await loadRegistres();

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Une erreur est survenue."
            );
        }
    };


    // ============================================
    // MODIFIER
    // ============================================

    const handleEdit = (registre) => {
        setEditingId(registre.id);

        setForm({
            nom_cours: registre.nom_cours,
            description_cours:
                registre.description_cours || "",
            date_cours:
                registre.date_cours
                    ? registre.date_cours.substring(0, 10)
                    : "",
            nombre_heures_ecoulees:
                registre.nombre_heures_ecoulees
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };


    // ============================================
    // ANNULER MODIFICATION
    // ============================================

    const cancelEdit = () => {
        setEditingId(null);

        setForm({
            nom_cours: "",
            description_cours: "",
            date_cours: "",
            nombre_heures_ecoulees: ""
        });
    };


    // ============================================
    // SUPPRIMER
    // ============================================

    const handleDelete = async (id) => {
        const confirmation = window.confirm(
            "Voulez-vous vraiment supprimer ce cours ?"
        );

        if (!confirmation) {
            return;
        }

        try {
            await api.delete(
                `/api/registres/${id}`
            );

            setMessage("Cours supprimé avec succès.");

            await loadRegistres();

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Impossible de supprimer le cours."
            );
        }
    };


    // ============================================
    // DÉCONNEXION
    // ============================================

    const handleLogout = async () => {
        try {
            await api.post("/auth/logout");
        } catch (error) {
            console.error(error);
        }

        navigate("/login");
    };


    // ============================================
    // TOTAL HEURES
    // ============================================

    const totalHeures = registres.reduce(
        (total, registre) =>
            total +
            Number(registre.nombre_heures_ecoulees || 0),
        0
    );


    return (
        <div className="dashboard">

            {/* HEADER */}
            <header className="dashboard-header">

                <div>
                    <span className="dashboard-logo">
                        R
                    </span>

                    <div>
                        <h1>Registre de Cours</h1>
                        <p>IITG</p>
                    </div>
                </div>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Déconnexion
                </button>

            </header>


            <main className="dashboard-content">

                {/* TITRE */}
                <section className="welcome-section">

                    <div>
                        <span className="small-title">
                            TABLEAU DE BORD
                        </span>

                        <h2>
                            Gestion du registre
                        </h2>

                        <p>
                            Enregistrez et suivez vos heures
                            de cours effectuées.
                        </p>
                    </div>

                </section>


                {/* STATISTIQUES */}
                <section className="stats">

                    <div className="stat-card">
                        <span>Cours enregistrés</span>

                        <strong>
                            {registres.length}
                        </strong>
                    </div>

                    <div className="stat-card">
                        <span>Total des heures</span>

                        <strong>
                            {totalHeures} h
                        </strong>
                    </div>

                </section>


                {/* FORMULAIRE */}
                <section className="dashboard-card">

                    <div className="card-header">
                        <div>
                            <span>
                                {editingId
                                    ? "MODIFICATION"
                                    : "NOUVEAU COURS"}
                            </span>

                            <h3>
                                {editingId
                                    ? "Modifier le cours"
                                    : "Ajouter une séance"}
                            </h3>
                        </div>
                    </div>


                    <form
                        className="course-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-field">
                            <label>
                                Nom du cours
                            </label>

                            <input
                                name="nom_cours"
                                value={form.nom_cours}
                                onChange={handleChange}
                                placeholder="Administration Systèmes & Réseaux"
                                required
                            />
                        </div>


                        <div className="form-field">
                            <label>
                                Date du cours
                            </label>

                            <input
                                type="date"
                                name="date_cours"
                                value={form.date_cours}
                                onChange={handleChange}
                                required
                            />
                        </div>


                        <div className="form-field">
                            <label>
                                Nombre d'heures
                            </label>

                            <input
                                type="number"
                                min="1"
                                name="nombre_heures_ecoulees"
                                value={
                                    form.nombre_heures_ecoulees
                                }
                                onChange={handleChange}
                                placeholder="4"
                                required
                            />
                        </div>


                        <div className="form-field full-width">
                            <label>
                                Description du cours
                            </label>

                            <textarea
                                name="description_cours"
                                value={
                                    form.description_cours
                                }
                                onChange={handleChange}
                                placeholder="Résumé des éléments vus durant la séance..."
                                rows="4"
                            />
                        </div>


                        <div className="form-actions">

                            {editingId && (
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={cancelEdit}
                                >
                                    Annuler
                                </button>
                            )}

                            <button
                                type="submit"
                                className="save-button"
                            >
                                {editingId
                                    ? "Enregistrer les modifications"
                                    : "Ajouter au registre"}
                            </button>

                        </div>

                    </form>

                </section>


                {message && (
                    <div className="dashboard-message">
                        {message}
                    </div>
                )}


                {/* LISTE */}
                <section className="dashboard-card">

                    <div className="card-header">
                        <div>
                            <span>HISTORIQUE</span>
                            <h3>Mes cours enregistrés</h3>
                        </div>

                        <button
                            className="refresh-button"
                            onClick={loadRegistres}
                        >
                            Actualiser
                        </button>
                    </div>


                    {loading ? (

                        <p className="empty-message">
                            Chargement...
                        </p>

                    ) : registres.length === 0 ? (

                        <div className="empty-state">
                            <h4>
                                Aucun cours enregistré
                            </h4>

                            <p>
                                Ajoutez votre première séance
                                avec le formulaire ci-dessus.
                            </p>
                        </div>

                    ) : (

                        <div className="table-container">

                            <table>

                                <thead>
                                    <tr>
                                        <th>Cours</th>
                                        <th>Date</th>
                                        <th>Heures</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {registres.map(
                                        (registre) => (

                                        <tr key={registre.id}>

                                            <td>
                                                <strong>
                                                    {
                                                        registre.nom_cours
                                                    }
                                                </strong>
                                            </td>

                                            <td>
                                                {new Date(
                                                    registre.date_cours
                                                ).toLocaleDateString(
                                                    "fr-FR"
                                                )}
                                            </td>

                                            <td>
                                                <span className="hours-badge">
                                                    {
                                                        registre.nombre_heures_ecoulees
                                                    } h
                                                </span>
                                            </td>

                                            <td>
                                                {
                                                    registre.description_cours ||
                                                    "—"
                                                }
                                            </td>

                                            <td>
                                                <div className="actions">

                                                    <button
                                                        className="edit-button"
                                                        onClick={() =>
                                                            handleEdit(
                                                                registre
                                                            )
                                                        }
                                                    >
                                                        Modifier
                                                    </button>

                                                    <button
                                                        className="delete-button"
                                                        onClick={() =>
                                                            handleDelete(
                                                                registre.id
                                                            )
                                                        }
                                                    >
                                                        Supprimer
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>
                    )}

                </section>

            </main>

        </div>
    );
}

export default Dashboard;