
export default function Questions() {
    return (
        <>
            <section className="py-5 py-md-5 contact-section position-relative overflow-hidden bg-g-orange">
     

                {/* Content */}
                <div className="position-relative container">
                    <div className="text-center mx-auto contact-content">

                        <h2 className="display-5 fw-bold text-white mb-4 fs-3">
                            لديك أسئلة؟ دعنا نتحدث!
                        </h2>

                        <p className="fs-6 text-white text-opacity-75 mb-4 mx-auto contact-description w-50">
                            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد
                            فقط إلقاء التحية، لا تتردد في التواصل.
                        </p>

                        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">

                            {/* Contact Button */}
                            <a
                                href="mailto:hello@adasah.com"
                                className="contact-btn-primary d-inline-flex align-items-center justify-content-center gap-2 px-4 py-2 fw-semibold bg-black rounded-3 text-decoration-none"
                            >
                                <i className="bi bi-envelope text-white"></i>
                                <span className="text-white f-12">تواصل معنا</span>
                            </a>

                            {/* Blog Button */}
                            <a
                                href="/blog"
                                data-discover="true"
                                className="contact-btn-secondary d-inline-flex align-items-center justify-content-center gap-2 px-4 py-2 border  border-opacity-25 fw-semibold rounded-3 text-decoration-none"
                            >
                                <span className="text-white f-12">تصفح المقالات</span>
                            </a>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
