function Footer() {
    return (
        <footer className="footer-section" id="footer">

            <div className="container">

                <div className="row g-4 py-5">

                    {/* Brand */}
                    <div className="col-lg-4">

                        <a href="/" className="footer-brand">
                            <i className="bi bi-person-workspace me-2"></i>
                            PortfolioHub
                        </a>

                        <p className="footer-description mt-3">
                            Create your professional portfolio,
                            showcase your talent, and build your
                            personal brand with ease.
                        </p>

                        <div className="social-links mt-4">

                            <a href="#footer" aria-label="Facebook">
                                <i className="bi bi-facebook"></i>
                            </a>

                            <a href="#footer" aria-label="Instagram">
                                <i className="bi bi-instagram"></i>
                            </a>

                            <a href="#footer" aria-label="LinkedIn">
                                <i className="bi bi-linkedin"></i>
                            </a>

                            <a href="#footer" aria-label="GitHub">
                                <i className="bi bi-github"></i>
                            </a>

                        </div>

                    </div>

                    {/* Quick Links */}
                    <div className="col-6 col-lg-2">

                        <h6>Quick Links</h6>

                        <ul className="footer-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#features">Features</a></li>
                            <li><a href="#how-it-works">How It Works</a></li>
                            <li><a href="/register">Get Started</a></li>
                        </ul>

                    </div>

                    {/* Resources */}
                    <div className="col-6 col-lg-3">

                        <h6>Resources</h6>

                        <ul className="footer-links">
                            <li><a href="#features">Templates</a></li>
                            <li><a href="#features">Portfolio Builder</a></li>
                            <li><a href="#how-it-works">Guide</a></li>
                            <li><a href="#footer">Help & Support</a></li>
                        </ul>

                    </div>

                    {/* Contact */}
                    <div className="col-lg-3">

                        <h6>Contact Us</h6>

                        <ul className="footer-links">
                            <li>
                                <i className="bi bi-envelope me-2"></i>
                                support@portfoliohub.com
                            </li>

                            <li>
                                <i className="bi bi-globe me-2"></i>
                                www.portfoliohub.com
                            </li>
                        </ul>

                    </div>

                </div>

                <hr className="footer-divider" />

                <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center py-3">

                    <p className="mb-2 mb-md-0">
                        © {new Date().getFullYear()} PortfolioHub. All rights reserved.
                    </p>

                    <div className="d-flex gap-3">
                        <a href="#footer">Privacy Policy</a>
                        <a href="#footer">Terms of Service</a>
                    </div>

                </div>

            </div>

        </footer>
    );
}

export default Footer;