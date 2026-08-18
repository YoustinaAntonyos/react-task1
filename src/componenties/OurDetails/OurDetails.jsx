
export default function OurDetails() {
    return (
        <>
            <section className="position-relative py-5 py-lg-5 overflow-hidden mt-5">

                {/* Background */}
                <div className="position-absolute top-0 start-0 w-100 h-100 bg-black" />

                {/* Grid Background */}
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                        backgroundImage: `
        linear-gradient(
          rgba(38,38,38,0.5) 1px,
          transparent 1px
        ),
        linear-gradient(
          90deg,
          rgba(38,38,38,0.5) 1px,
          transparent 1px
        )
      `,
                        backgroundSize: "60px 60px"
                    }}
                />

                {/* Glow Effects */}
                <div className="position-absolute top-0 start-0 w-100 h-100 opacity-25">

                    <div
                        className="position-absolute rounded-circle"
                        style={{
                            top: "80px",
                            left: "80px",
                            width: "288px",
                            height: "288px",
                            backgroundColor: "rgba(249, 115, 22, 0.2)",
                            filter: "blur(100px)"
                        }}
                    />

                    <div
                        className="position-absolute rounded-circle"
                        style={{
                            bottom: "80px",
                            right: "80px",
                            width: "384px",
                            height: "384px",
                            backgroundColor: "rgba(234, 179, 8, 0.1)",
                            filter: "blur(120px)"
                        }}
                    />

                </div>

                {/* Content */}
                <div className="position-relative container px-3 px-sm-4 px-lg-5 text-center">

                    {/* Label */}
                    <span className="section-label d-inline-flex align-items-center gap-2 mb-4 f-12 text-orange fw-bold border-orange py-2 px-3 rounded-pill">

                        <span
                            className="bg-orange rounded-circle"
                            style={{
                                width: "8px",
                                height: "8px"
                            }}
                        />

                        من نحن
                    </span>

                    {/* Heading */}
                    <h1 className="display-4 fw-bold text-white mb-4 f-24">
                        مهمتنا هي{" "}
                        <span className="grediant-h">
                            الإعلام والإلهام
                        </span>
                    </h1>

                    <p
                        className="fs-6 text-secondary mx-auto lh-base mb-5"
                        style={{ maxWidth: "630px" }}
                    >
                        مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح
                        عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على
                        تنمية مهاراتهم من خلال محتوى عالي الجودة.
                    </p>

                    <div
                        className="row row-cols-2 row-cols-md-4 g-3 mx-auto"
                        style={{ maxWidth: "850px" }}
                    >

                        {/* Monthly Readers */}
                        <div className="col">
                            <div className="glass-card p-3 rounded-4 h-100 bg-black border border-dark">

                                <i className="bi bi-people fs-4 text-orange d-block mb-1"></i>

                                <div className="fs-4 fw-bold grediant-h ">
                                    +2مليون
                                </div>

                                <div className="f-12 text-secondary">
                                    قارئ شهرياً
                                </div>

                            </div>
                        </div>

                        {/* Published Articles */}
                        <div className="col">
                            <div className="glass-card p-3 rounded-4 h-100 bg-black border border-dark">

                                <i className="bi bi-newspaper fs-4 text-orange d-block mb-1"></i>

                                <div className="fs-4 fw-bold grediant-h">
                                    +500
                                </div>

                                <div className="f-12 text-secondary">
                                    مقالة منشورة
                                </div>

                            </div>
                        </div>

                        {/* Expert Writers */}
                        <div className="col">
                            <div className="glass-card p-3 rounded-4 h-100 bg-black border border-dark">

                                <i className="bi bi-pen fs-4 text-orange d-block mb-1"></i>

                                <div className="fs-4 fw-bold grediant-h">
                                    +50
                                </div>

                                <div className="small text-secondary">
                                    كاتب خبير
                                </div>

                            </div>
                        </div>

                        {/* Categories */}
                        <div className="col">
                            <div className="glass-card p-3 rounded-4 h-100 bg-black border border-dark">

                                <i className="bi bi-book fs-4 text-orange d-block mb-1"></i>

                                <div className="fs-4 fw-bold grediant-h ">
                                    +15
                                </div>

                                <div className="f-12 text-secondary">
                                    تصنيف
                                </div>

                            </div>
                        </div>

                    </div>

                </div>

            </section>
        </>
    )
}
