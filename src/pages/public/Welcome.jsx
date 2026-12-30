import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "../../styles/welcome.css";
function Welcome() {

    const features = [
        {
            icon: "bi-palette",
            title: "Beautiful Templates",
            description: "Choose from professionally designed templates to create your unique portfolio."
        },
        {
            icon: "bi-pencil-square",
            title: "Easy Customization",
            description: "Customize your personal information, skills, projects, and experience easily."
        },
        {
            icon: "bi-eye",
            title: "Live Preview",
            description: "Preview your portfolio instantly before sharing it with the world."
        },
        {
            icon: "bi-phone",
            title: "Responsive Design",
            description: "Your portfolio looks beautiful on desktop, tablet, and mobile devices."
        },
        {
            icon: "bi-briefcase",
            title: "Showcase Projects",
            description: "Display your best work and highlight your professional achievements."
        },
        {
            icon: "bi-cloud-check",
            title: "Save Your Work",
            description: "Keep your portfolio information saved in your browser using LocalStorage."
        }
    ];

    return (
        <>
            <Navbar />

            {/* ================= HERO SECTION ================= */}
            <section className="hero-section" id="home">

                <div className="container">

                    <div className="row align-items-center g-5">

                        {/* Hero Content */}
                        <div className="col-lg-6">

                            <span className="hero-badge">
                                <i className="bi bi-stars me-2"></i>
                                Your personal brand starts here
                            </span>

                            <h1 className="hero-title mt-4">
                                Build Your
                                <span className="text-primary"> Professional </span>
                                Portfolio Easily.
                            </h1>

                            <p className="hero-description mt-3">
                                Create a beautiful personal portfolio without
                                writing code. Showcase your skills, projects,
                                and experience with PortfolioHub.
                            </p>

                            <div className="d-flex flex-wrap gap-3 mt-4">

                                <a href="/register" className="btn btn-primary btn-lg px-4">
                                    Get Started Free
                                    <i className="bi bi-arrow-right ms-2"></i>
                                </a>

                                <a href="#features" className="btn btn-outline-secondary btn-lg px-4">
                                    Explore Features
                                </a>

                            </div>

                            <div className="hero-info mt-4">
                                <span>
                                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                                    Easy to use
                                </span>

                                <span>
                                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                                    No coding required
                                </span>
                            </div>

                        </div>

                        {/* Hero Preview */}
                        <div className="col-lg-6">

                            <div className="hero-preview">

                                <div className="preview-window">

                                    <div className="preview-header">
                                        <div className="preview-dots">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>

                                        <span className="preview-url">
                                            myportfolio.com
                                        </span>

                                    </div>

                                    <div className="preview-body">

                                        <div className="preview-navbar">
                                            <strong>John Doe.</strong>

                                            <div>
                                                <span>Home</span>
                                                <span>About</span>
                                                <span>Projects</span>
                                            </div>
                                        </div>

                                        <div className="preview-content">

                                            <div className="preview-text">

                                                <span className="preview-small">
                                                    HELLO, I'M
                                                </span>

                                                <h2>
                                                    John <br />
                                                    <span>Doe.</span>
                                                </h2>

                                                <p>
                                                    Frontend Developer &
                                                    Creative Designer.
                                                </p>

                                                <div className="preview-button">
                                                    View My Work
                                                </div>

                                            </div>

                                            <div className="preview-avatar">
                                                <i className="bi bi-person-fill"></i>
                                            </div>

                                        </div>

                                        <div className="preview-skills">
                                            <span>React.js</span>
                                            <span>JavaScript</span>
                                            <span>UI Design</span>
                                        </div>

                                    </div>

                                </div>

                                <div className="floating-card floating-card-top">
                                    <i className="bi bi-palette-fill text-primary"></i>
                                    <span>Beautiful Templates</span>
                                </div>

                                <div className="floating-card floating-card-bottom">
                                    <i className="bi bi-check-circle-fill text-success"></i>
                                    <span>Easy Portfolio Creation</span>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= FEATURES SECTION ================= */}
            <section className="features-section" id="features">

                <div className="container">

                    <div className="section-heading text-center">

                        <span className="section-label">
                            OUR FEATURES
                        </span>

                        <h2>
                            Everything You Need to
                            <span className="text-primary"> Stand Out</span>
                        </h2>

                        <p>
                            Powerful tools to help you create and manage
                            your professional portfolio.
                        </p>

                    </div>

                    <div className="row g-4 mt-4">

                        {features.map((feature, index) => (

                            <div className="col-md-6 col-lg-4" key={index}>

                                <div className="feature-card h-100">

                                    <div className="feature-icon">
                                        <i className={`bi ${feature.icon}`}></i>
                                    </div>

                                    <h5>{feature.title}</h5>

                                    <p>{feature.description}</p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* ================= HOW IT WORKS ================= */}
            <section className="how-section" id="how-it-works">

                <div className="container">

                    <div className="section-heading text-center">

                        <span className="section-label">
                            SIMPLE PROCESS
                        </span>

                        <h2>
                            Create Your Portfolio in
                            <span className="text-primary"> 3 Steps</span>
                        </h2>

                        <p>
                            Start building your professional online presence today.
                        </p>

                    </div>

                    <div className="row g-4 mt-4">

                        <div className="col-md-4">
                            <div className="step-card">
                                <div className="step-number">01</div>
                                <i className="bi bi-person-plus step-icon"></i>
                                <h5>Create Your Account</h5>
                                <p>Register and set up your personal profile.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="step-card">
                                <div className="step-number">02</div>
                                <i className="bi bi-grid step-icon"></i>
                                <h5>Choose Your Template</h5>
                                <p>Select a beautiful template that matches your style.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="step-card">
                                <div className="step-number">03</div>
                                <i className="bi bi-rocket-takeoff step-icon"></i>
                                <h5>Build & Share</h5>
                                <p>Add your information and showcase your portfolio.</p>
                            </div>
                        </div>

                    </div>

                </div>

            </section>

            {/* ================= CTA SECTION ================= */}
            <section className="cta-section">

                <div className="container text-center">

                    <h2>
                        Ready to Build Your
                        <br />
                        Professional Portfolio?
                    </h2>

                    <p>
                        Start showcasing your skills and projects today.
                    </p>

                    <a href="/register" className="btn btn-light btn-lg px-5">
                        Create Your Portfolio
                        <i className="bi bi-arrow-right ms-2"></i>
                    </a>

                </div>

            </section>

            <Footer />

        </>
    );
}

export default Welcome;