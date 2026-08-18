import { NavLink } from "react-router";

export default function Navbar() {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-black position-fixed top-0 start-0 end-0 ">
                <div className="container">

                    <a className="d-flex gap-3 text-decoration-none text-white" href="/" data-discover="true">
                        <div className=" position-relative">
                            <img
                                alt="Photography Logo"
                                className="w-logo"
                                src="/src/assets/logo-GdqARQRt.png"
                            />
                        </div>
                        <div className="d-flex flex-column">
                            <span className=" text-white opacity-75 fw-bold">
                                عدسة
                            </span>
                            <span className=" text-orange f-10">
                                عالم التصوير الفوتوغرافي
                            </span>
                        </div>
                    </a>

                    <button
                        className="navbar-toggler bg-secondary"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 f-12 text-gray fw-bold">
                            <li className="nav-item">
                                <NavLink className="nav-link " aria-current="page" to="/">
                                    الرئيسية
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" aria-current="page" to="/blog">
                                    المدونة
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link  " aria-current="page" to="/aboutus">
                                    من نحن
                                </NavLink>
                            </li>

                        </ul>
                        <ul className="d-flex mb-2 mb-lg-0 gap-3">
                            <div className="search-icon d-flex ">
                                <i className="bi bi-search align-content-center justify-content-center"></i>
                            </div>
                            <a className="btn text-white btn-bg-orange rounded-pill f-12 fw-bold px-3 py-2" href="/blog" data-discover="true">ابدأ القراءة</a>

                        </ul>
                    </div>
                </div>
            </nav>

        </>
    )
}
