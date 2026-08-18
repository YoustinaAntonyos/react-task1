import './Details.css'

export default function Details() {
  return (

    <>
      <section className='bg-black border-bottom border-dark pt-5'>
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
        <div className="position-relative container px-3 px-sm-4 px-lg-5 py-5 py-lg-5">
          <div className="text-center mw-100 mx-auto" style={{ maxWidth: "960px" }}>

            {/* Section Label */}
            <div className="section-label d-inline-flex align-items-center gap-2 mb-5">
              <span className="position-relative d-flex">
                
                <span
                  className="position-relative d-inline-flex bg-orange rounded-circle"
                  style={{ width: "8px", height: "8px" }}
                />
              </span>

              <span className="f-12 fw-medium text-opacity-75 text-light">
                مرحباً بك في عدسة
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="display-1 fw-bold text-white mb-4 lh-sm">
              اكتشف <span className="grediant-h">فن</span>
              <br />
              التصوير الفوتوغرافي
            </h1>

            {/* Description */}
            <p
              className="fs-5 text-secondary mb-5 mx-auto lh-base"
              style={{ maxWidth: "672px" }}
            >
              انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك <br /> في التصوير.
            </p>

            {/* Buttons */}
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-5 pb-3">

              <a
                className="btn-primary text-white btn-bg-orange px-4 py-3 rounded-pill  d-inline-flex align-items-center justify-content-center gap-2 "
                href="/blog"
                data-discover="true"
              >
                <span className='f-12 fw-bold'>استكشف المقالات</span>
                <i className="bi bi-arrow-left f-12"></i>
              </a>

              <a
                className="btn-secondary  text-white border border-dark px-4 py-3 rounded-pill  d-inline-flex align-items-center justify-content-center gap-2 "
                href="/about"
                data-discover="true"
              >
                <i className="bi bi-info-circle f-12"></i>
                <span className='f-12 fw-bold'>اعرف المزيد</span>
              </a>

            </div>

            {/* Statistics */}
            <div className="row row-cols-2 row-cols-md-4 g-3 gap-4 mx-auto" style={{ maxWidth: "700px" }}>

              {/* Articles */}
              <div
                className="col border border-dark rounded-4"
                style={{ width: "150px", height: "120px" }}
              >
                <div className="glass-card p-3 h-100">
                  <i className="bi bi-newspaper fs-5 text-orange d-block mb-1"></i>

                  <p className="fs-4 fw-bold grediant-h mb-0">
                    +50
                  </p>

                  <p className="small text-secondary mb-0 f-12">
                    مقالة
                  </p>
                </div>
              </div>

              {/* Readers */}
              <div
                className="col border border-dark rounded-4"
                style={{ width: "150px", height: "120px" }}
              >
                <div className="glass-card p-3 h-100">
                  <i className="bi bi-people fs-5 text-orange d-block mb-1"></i>

                  <p className="fs-4 fw-bold grediant-h mb-0">
                    +10ألف
                  </p>

                  <p className="small text-secondary mb-0 f-12">
                    قارئ
                  </p>
                </div>
              </div>

              {/* Categories */}
              <div
                className="col border border-dark rounded-4"
                style={{ width: "150px", height: "120px" }}
              >
                <div className="glass-card p-3 h-100">
                  <i className="bi bi-folder2-open fs-5 text-orange d-block mb-1"></i>

                  <p className="fs-4 fw-bold grediant-h mb-0">
                    4
                  </p>

                  <p className="small text-secondary mb-0 f-12">
                    تصنيفات
                  </p>
                </div>
              </div>

              {/* Writers */}
              <div
                className="col border border-dark rounded-4"
                style={{ width: "150px", height: "120px" }}
              >
                <div className="glass-card p-3 h-100">
                  <i className="bi bi-pen fs-5 text-orange d-block mb-1"></i>

                  <p className="fs-4 fw-bold grediant-h mb-0">
                    6
                  </p>

                  <p className="small text-secondary mb-0 f-12">
                    كاتب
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
