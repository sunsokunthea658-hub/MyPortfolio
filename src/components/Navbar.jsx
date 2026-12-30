function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-white py-3 sticky-top shadow-sm">
            <div className="container">

                {/* Logo */}
                <a className="navbar-brand fw-bold fs-4" href="/">
                    <i className="bi bi-person-workspace text-primary me-2"></i>
                    Portfolio<span className="text-primary">Hub</span>
                </a>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation Links */}
                <div className="collapse navbar-collapse" id="navbarMenu">

                    <ul className="navbar-nav mx-auto gap-lg-3">

                        <li className="nav-item">
                            <a className="nav-link active" href="#home">
                                Home
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#features">
                                Features
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#how-it-works">
                                How It Works
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#footer">
                                About
                            </a>
                        </li>

                    </ul>

                    {/* Authentication Buttons */}
                    <div className="d-flex gap-2 mt-3 mt-lg-0">

                        <a href="/login" className="btn btn-outline-primary px-4">
                            Login
                        </a>

                        <a href="/register" className="btn btn-primary px-4">
                            Get Started
                        </a>

                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;