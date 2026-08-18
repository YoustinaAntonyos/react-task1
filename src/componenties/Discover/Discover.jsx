
export default function Discover() {
    return (
        <>
            <div className="position-relative py-5 overflow-hidden pt-5 mt-5">

                <div className="position-absolute top-0 start-0 w-100 h-100 bg-black" />

                {/* Grid Background */}
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                        backgroundImage: `
        linear-gradient(rgba(38,38,38,0.5) 1px, transparent 1px),
        linear-gradient(90deg, rgba(38,38,38,0.5) 1px, transparent 1px)
      `,
                        backgroundSize: "60px 60px"
                    }}
                />

                {/* Glow Effects */}
                <div className="position-absolute top-0 start-0 w-100 h-100">

                    <div
                        className="position-absolute rounded-circle"
                        style={{
                            top: 0,
                            left: "25%",
                            width: "384px",
                            height: "384px",
                            backgroundColor: "rgba(249, 115, 22, 0.1)",
                            filter: "blur(64px)"
                        }}
                    />

                    <div
                        className="position-absolute rounded-circle"
                        style={{
                            bottom: 0,
                            right: "25%",
                            width: "384px",
                            height: "384px",
                            backgroundColor: "rgba(234, 179, 8, 0.05)",
                            filter: "blur(64px)"
                        }}
                    />

                </div>

                {/* Content */}
                <div className="position-relative container px-3 px-sm-4 px-lg-5 text-center">

                    <span className="section-label d-inline-flex align-items-center text-orange border-orange py-2 px-3 rounded-pill f-12  gap-2 mb-4">
                        <i className="bi bi-newspaper"></i>
                        مدونتنا
                    </span>

                    <h1 className="display-4 fw-bold text-white mb-4">
                        استكشف <span className="grediant-h">مقالاتنا</span>
                    </h1>

                    <p
                        className="fs-6 text-secondary mx-auto"
                        style={{ maxWidth: "672px" }}
                    >
                        اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
                    </p>

                </div>

            </div>
        </>
    )
}
