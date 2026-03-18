import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header style={styles.header}>
            <h1 style={styles.title}>Creator Dashboard</h1>
            <nav style={styles.nav}>
                <Link to="/">Home</Link>
                <Link to="/upload">Upload</Link>
                <Link to="/upload-jobs">Jobs</Link>
            </nav>
        </header>
    );
}

const styles = {
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 24px",
        borderBottom: "1px solid #ddd",
    },
    title: {
        margin: 0,
        fontSize: "20px",
    },
    nav: {
        display: "flex",
        gap: "16px",
    },
} as const;
