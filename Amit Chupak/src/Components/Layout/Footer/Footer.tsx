import "./Footer.css";

export function Footer() {
    return (
        <footer className="Footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} Amit Chupak. All rights reserved.</p>
            </div>
        </footer>
    );
}

