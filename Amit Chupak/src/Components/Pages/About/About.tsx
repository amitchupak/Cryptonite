import "./About.css";
import profilePic from "../../../assets/profilePic.jpg";

export function About() {
    return (
        <div className="About">
            <h2 className="page-title">About</h2>
            <div className="about-container">
                <div className="about-section">
                    <h3>Project Description</h3>
                    <p>
                        Cryptonite is a comprehensive cryptocurrency information website that provides
                        real-time data, market analysis, and AI-powered investment recommendations for
                        virtual currencies. The website displays information about the top 100
                        cryptocurrencies, allows users to track selected coins in real-time, and
                        provides intelligent recommendations based on market data analysis.
                    </p>
                </div>

                <div className="about-section">
                    <h3>Developer Information</h3>
                    <div className="developer-info">
                        <div className="developer-photo">
                            <div className="photo-placeholder">
                                <img src={profilePic} alt="Developer" />
                            </div>
                        </div>
                        <div className="developer-details">
                            <p>
                                <strong>Name:</strong> Amit Chupak
                            </p>
                            <p>
                                <strong>Course:</strong> Full Stack Web Developer
                            </p>
                            <p>
                                <strong>Institution:</strong> John Bryce
                            </p>
                            <p>
                                <strong>Technologies Used:</strong> HTML, CSS, TypeScript, React,
                                Redux, API Integration, AI Integration
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
