import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div style={styles.pageContainer}>
      {/* HEADER */}
      <header style={styles.header}>
        <nav>
          <ul style={styles.navList}>
            <li>
              <Link to="/" style={styles.link}>
                Accueil
              </Link>
            </li>
            <li>
              <Link to="/login" style={styles.link}>
                Connexion
              </Link>
            </li>
            <li>
              <Link to="/register" style={styles.link}>
                Créer un compte
              </Link>
            </li>
            <li>
              <Link to="/demo" style={styles.link}>
                Demander une démo
              </Link>
            </li>
            <li>
              <Link to="/pricing" style={styles.link}>
                Tarifs
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* MAIN */}
      <main style={styles.main}>
        {/* HERO */}
        <section style={styles.hero}>
          <h2 style={styles.title}>
            Créez vos décors{" "}
            <span style={styles.highlight}>scénographiques</span> en toute
            simplicité
          </h2>
          <p style={styles.subtitle}>
            Notre plateforme vous permet de modéliser, collaborer et exporter
            vos projets de scénographie visuellement et efficacement.
          </p>
          <button style={styles.button}>Voir une démo</button>
        </section>

        {/* ÉTAPES */}
        <section style={styles.section}>
          {[
            { title: "1. Importez vos images", icon: "🖼️" },
            { title: "2. Ajoutez des éléments scéniques", icon: "🎭" },
            { title: "3. Collaborez et exportez", icon: "🚀" },
          ].map((step, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.icon}>{step.icon}</div>
              <h4 style={styles.cardTitle}>{step.title}</h4>
            </div>
          ))}
        </section>

        {/* VIDÉO */}
        {/* Vidéo démo */}
        <section style={styles.videoSection}>
          <h3 style={styles.sectionTitle}>Regardez Scenography en action</h3>
          <iframe
            width="100%"
            height="400"
            style={{ borderRadius: "1rem", border: "none" }}
            src="https://www.youtube.com/embed/tgbNymZ7vqY"
            title="Démo vidéo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </section>

        {/* TÉMOIGNAGES */}
        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>Ce que disent nos utilisateurs</h3>
          {[
            {
              name: "Julie M.",
              text: "Une solution incroyable pour mes projets scénographiques !",
            },
            {
              name: "Théo B.",
              text: "Très intuitive et rapide à prendre en main.",
            },
            {
              name: "Agence Lumière",
              text: "Un vrai gain de temps et un rendu bluffant pour nos clients.",
            },
          ].map((t, i) => (
            <div key={i} style={styles.card}>
              <p style={styles.testimonialText}>"{t.text}"</p>
              <p style={styles.testimonialName}>{t.name}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

const styles = {
  pageContainer: {
    backgroundColor: "#f8fafc",
    fontFamily: "Inter, sans-serif",
    overflowX: "hidden",
  },
  header: {
    padding: "1.5rem 2rem",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
    position: "fixed",
    top: 0,
    right: 0,
    width: "100%",
    zIndex: 100,
    display: "flex",
    justifyContent: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
  },

  navList: {
    listStyle: "none",
    display: "flex",
    gap: "2rem", 
    margin: 0,
    padding: 0,
  },

  link: {
    color: "#1e293b",
    textDecoration: "none",
    fontWeight: 500,
    fontSize: "1rem",
    transition: "color 0.2s ease",
  },
  main: {
    paddingTop: "6rem",
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  hero: {
    textAlign: "center",
    marginBottom: "5rem",
  },
  title: {
    fontSize: "3rem",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "1rem",
  },
  highlight: {
    color: "#6366f1",
  },
  subtitle: {
    fontSize: "1.25rem",
    color: "#475569",
    maxWidth: "600px",
    margin: "0 auto 2rem",
  },
  button: {
    backgroundColor: "#6366f1",
    color: "#fff",
    padding: "1rem 2rem",
    fontSize: "1rem",
    borderRadius: "0.5rem",
    fontWeight: "600",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  section: {
    display: "flex",
    gap: "2rem",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: "5rem",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "2rem",
    borderRadius: "1rem",
    boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
    width: "250px",
    textAlign: "center",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  cardTitle: {
    color: "#1e293b",
    fontSize: "1.2rem",
    marginTop: "1rem",
  },
  icon: {
    fontSize: "2.5rem",
  },
  videoSection: {
    maxWidth: "800px",
    textAlign: "center",
    marginBottom: "5rem",
  },
  sectionTitle: {
    fontSize: "2rem",
    color: "#1e293b",
    marginBottom: "1rem",
  },
  videoBox: {
    backgroundColor: "#cbd5e1",
    height: "300px",
    borderRadius: "1rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#475569",
    fontSize: "1.2rem",
  },
  testimonialText: {
    fontStyle: "italic",
    color: "#475569",
  },
  testimonialName: {
    fontWeight: "bold",
    color: "#1e293b",
    marginTop: "1rem",
  },
};

export default LandingPage;
