
export default function RateUs() {
    return (
        <>
            <section className="py-5 bg-black border-top border-bottom border-secondary">
                <div className="container px-3 px-sm-4 px-lg-5">

                    {/* Section Header */}
                    <div className="text-center mb-5">

                        <h2 className="fs-2 fw-bold text-white mb-3 d-flex align-items-center justify-content-center gap-3">

                            {/* Left Line */}
                            <span
                                className="rounded"
                                style={{
                                    width: "6px",
                                    height: "32px",
                                    background: "linear-gradient(to bottom, #f97316, #eab308)"
                                }}
                            />

                            قيمنا

                            {/* Right Line */}
                            <span
                                className="rounded"
                                style={{
                                    width: "6px",
                                    height: "32px",
                                    background: "linear-gradient(to bottom, #eab308, #f97316)"
                                }}
                            />

                        </h2>

                        <p
                            className="fs-6 text-secondary mx-auto mb-0"
                            style={{ maxWidth: "672px" }}
                        >
                            المبادئ التي توجه كل ما نقوم بإنشائه
                        </p>

                    </div>


                    {/* Values */}
                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 mx-auto"
                    style={{ maxWidth: "900px" }}
                    >

                        {/* Quality */}
                        <div className="col">
                            <div
                                className="position-relative p-3 bg-dark bg-opacity-50 rounded-4 border border-secondary text-center overflow-hidden h-100"
                            >

                                <div
                                    className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                                    style={{
                                        background: "linear-gradient(135deg, #f97316, #eab308)"
                                    }}
                                />

                                <div className="position-relative">

                                    <i className="bi bi-bullseye fs-2 text-orange d-block mb-3"></i>

                                    <h3 className="fs-6 fw-bold text-white mb-2">
                                        الجودة أولاً
                                    </h3>

                                    <p className="f-12 text-secondary mb-0">
                                        محتوى مدروس ومكتوب بخبرة
                                    </p>

                                </div>
                            </div>
                        </div>


                        {/* Practical Focus */}
                        <div className="col">
                            <div
                                className="position-relative p-3 bg-dark bg-opacity-50 rounded-4 border border-secondary text-center overflow-hidden h-100"
                            >

                                <div
                                    className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                                    style={{
                                        background: "linear-gradient(135deg, #ea580c, #fb923c)"
                                    }}
                                />

                                <div className="position-relative">

                                    <i className="bi bi-lightning-charge-fill fs-2 text-orange d-block mb-3"></i>

                                    <h3 className="fs-6 fw-bold text-white mb-2">
                                        تركيز عملي
                                    </h3>

                                    <p className="f-12 text-secondary mb-0">
                                        أمثلة واقعية يمكنك تطبيقها اليوم
                                    </p>

                                </div>
                            </div>
                        </div>


                        {/* Community */}
                        <div className="col">
                            <div
                                className="position-relative p-3 bg-opacity-50 bg-dark rounded-4 border border-secondary text-center overflow-hidden h-100"
                            >

                                <div
                                    className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                                    style={{
                                        background: "linear-gradient(135deg, #f97316, #eab308)"
                                    }}
                                />

                                <div className="position-relative">

                                    <i className="bi bi-people-fill fs-2 text-orange d-block mb-3"></i>

                                    <h3 className="fs-6 fw-bold text-white mb-2">
                                        المجتمع
                                    </h3>

                                    <p className="f-12 text-secondary mb-0">
                                        تعلم مع آلاف المصورين
                                    </p>

                                </div>
                            </div>
                        </div>


                        {/* Always Updated */}
                        <div className="col">
                            <div
                                className="position-relative p-3 bg-opacity-50 bg-dark rounded-4 border border-secondary text-center overflow-hidden h-100"
                            >

                                <div
                                    className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                                    style={{
                                        background: "linear-gradient(135deg, #ea580c, #fb923c)"
                                    }}
                                />

                                <div className="position-relative">

                                    <i className="bi bi-arrow-repeat fs-2 text-orange d-block mb-3"></i>

                                    <h3 className="fs-6 fw-bold text-white mb-2">
                                        دائماً محدث
                                    </h3>

                                    <p className="f-12 text-secondary mb-0">
                                        أحدث الاتجاهات وأفضل الممارسات
                                    </p>

                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </section>
        </>
    )
}
