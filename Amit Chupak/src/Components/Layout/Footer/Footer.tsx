import "./Footer.css";

export function Footer() {
    return (
        <footer className="Footer">
            <div className="footer-content">
                <p>All rights reserved &copy; {new Date().getFullYear()} Amit Chupak </p>
            </div>
        </footer>
    );
}

