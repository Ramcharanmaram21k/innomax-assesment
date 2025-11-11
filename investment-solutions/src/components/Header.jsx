import logo from "../assets/logo4.png";

function Header() {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary py-2">
            <div className="container-fluid">
                {/* Left: Brand */}
                <a className="navbar-brand d-flex align-items-center gap-2" href="#">
                    <img src={logo} alt="Logo" width="36" height="36" className="d-inline-block" />
                    OngoleBulls
                </a>

                {/* Toggler for mobile */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>

                {/* Centered nav and dropdowns */}
                <div className="collapse navbar-collapse" id="navbarContent">
                    <div className="d-none d-lg-block flex-grow-1" /> {/* Spacer for centering */}

                    <ul className="navbar-nav mx-auto gap-lg-4 text-uppercase fw-semibold">
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Services</a>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                id="aboutDropdown"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                About Us
                            </a>
                            <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                                <li><a className="dropdown-item" href="#">Who We Are</a></li>
                                <li><a className="dropdown-item" href="#">Our Team</a></li>
                                <li><a className="dropdown-item" href="#">Careers</a></li>
                            </ul>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                id="resourcesDropdown"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                Resources
                            </a>
                            <ul className="dropdown-menu" aria-labelledby="resourcesDropdown">
                                <li><a className="dropdown-item" href="#">Blog</a></li>
                                <li><a className="dropdown-item" href="#">Guides</a></li>
                                <li><a className="dropdown-item" href="#">FAQs</a></li>
                            </ul>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#">Contact Us!</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Careers</a>
                        </li>
                    </ul>

                    {/* Right: Login button */}
                    <div className="ms-auto">
                        <a className="btn btn-outline-danger rounded-pill px-4" href="#">Login</a>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Header;
