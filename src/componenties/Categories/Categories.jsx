import './Categories.css'

export default function Categories() {
  // const cats = [
  //   {icon:'bi-gear-fill', title:'إضاءة', count:3},
  //   {icon:'bi-person-fill', title:'بورتريه', count:3},
  //   {icon:'bi-image-fill', title:'مناظر طبيعية', count:2},
  //   {icon:'bi-tools', title:'تقنيات', count:5},
  //   {icon:'bi-wrench', title:'معدات', count:3},
  // ]

  // return (
  //   <section className="categories-section py-5">
  //     <div className="container">
  //       <div className="row g-4">
  //         {cats.map((c, i) => (
  //           <div className="col-12 col-md-6 col-lg-4" key={i}>
  //             <div className="p-4 category-card h-100 text-end">
  //               <div className="icon-wrap mb-3"><i className={`bi ${c.icon} text-orange`} /></div>
  //               <h5 className="fw-bold">{c.title}</h5>
  //               <div className="text-muted small">{c.count} مقالة</div>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div>
  //   </section>
  // )
  return (
    <>
      <section className="py-5 bg-black position-relative border-top border-bottom border-secondary">
        <div className="container px-3 px-sm-4 px-lg-5">

          <div className="text-center mb-5">
            <span className="section-label mb-3 d-inline-flex align-items-center text-orange f-12">
              <span className="position-relative d-flex ms-2">
                <span className="position-absolute d-inline-flex bg-orange opacity-75 rounded-circle"
                  style={{ width: "8px", height: "8px" }} />
                <span className="position-relative d-inline-flex bg-orange rounded-circle"
                  style={{ width: "8px", height: "8px" }} />
              </span>
              التصنيفات
            </span>

            <h2 className="section-title text-white h1 fw-bold">
              استكشف حسب الموضوع
            </h2>

            <p className="section-subtitle mw-100 mx-auto text-secondary">
              اعثر على محتوى مصمم حسب اهتماماتك
            </p>
          </div>

          <div className="row row-cols-2 row-cols-md-4 g-3 g-md-4 p-5 gap-4">

            {/* إضاءة */}
            <a
              className=" position-relative d-block p-4 rounded-4 bg-black border border-secondary overflow-hidden text-decoration-none"
              href="/blog?category=إضاءة"
              data-discover="true"
              style={{ width:"220px" }}
            >
              <div
                className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                // style={{
                //   background: "linear-gradient(135deg, #f97316, #eab308)"
                // }}
              />

              <div className="position-relative z-1">

                <div
                  className="d-flex align-items-center justify-content-center mb-3 rounded-3 "
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "rgba(249, 115, 22, 0.1)",
                    border: "#f97316 solid 1px"
                  }}
                >
                  <i className="bi bi-sun fs-5 text-orange"></i>
                </div>

                <h3 className="fw-bold fs-5 text-white mb-1">
                  إضاءة
                </h3>

                <p className="small text-secondary mb-0">
                  3 مقالة
                </p>

                <div
                  className="position-absolute top-0 start-0 m-4 rounded-circle d-flex align-items-center justify-content-center opacity-0"
                  style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#262626"
                  }}
                >
                  <i className="bi bi-arrow-left text-white"></i>
                </div>

              </div>
            </a>


            {/* بورتريه */}
            <a
              className="position-relative d-block p-4 rounded-4 bg-black border border-secondary overflow-hidden text-decoration-none"
              href="/blog?category=بورتريه"
              data-discover="true"
              style={{ width:"220px" }}
            >
              <div
                className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                style={{
                  background: "linear-gradient(135deg, #ea580c, #fb923c)"
                }}
              />

              <div className="position-relative z-1">

                <div
                  className="d-flex align-items-center justify-content-center mb-3 rounded-3"
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "rgba(249, 115, 22, 0.1)",
                    border: "#f97316 solid 1px"
                  }}
                >
                  <i className="bi bi-person fs-5 text-orange"></i>
                </div>

                <h3 className="fw-bold fs-5 text-white mb-1">
                  بورتريه
                </h3>

                <p className="small text-secondary mb-0">
                  3 مقالة
                </p>

                <div
                  className="position-absolute top-0 start-0 m-4 rounded-circle d-flex align-items-center justify-content-center opacity-0"
                  style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#262626"
                  }}
                >
                  <i className="bi bi-arrow-left text-white"></i>
                </div>

              </div>
            </a>


            {/* مناظر طبيعية */}
            <a
              className="position-relative d-block p-4 rounded-4 bg-black border border-secondary overflow-hidden text-decoration-none"
              href="/blog?category=مناظر طبيعية"
              data-discover="true"
              style={{ width:"220px" }}
            >
              <div
                className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                style={{
                  background: "linear-gradient(135deg, #f97316, #eab308)"
                }}
              />

              <div className="position-relative z-1">

                <div
                  className="d-flex align-items-center justify-content-center mb-3 rounded-3 "
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "rgba(249, 115, 22, 0.1)",
                    border: "#f97316 solid 1px"
                  }}
                >
                  <i className="bi bi-image fs-5 text-orange"></i>
                </div>

                <h3 className="fw-bold fs-5 text-white mb-1">
                  مناظر طبيعية
                </h3>

                <p className="small text-secondary mb-0">
                  2 مقالة
                </p>

                <div
                  className="position-absolute top-0 start-0 m-4 rounded-circle d-flex align-items-center justify-content-center opacity-0"
                  style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#262626"
                  }}
                >
                  <i className="bi bi-arrow-left text-white"></i>
                </div>

              </div>
            </a>


            {/* تقنيات */}
            <a
              className="position-relative d-block p-4 rounded-4 bg-black border border-secondary overflow-hidden text-decoration-none"
              href="/blog?category=تقنيات"
              data-discover="true"
              style={{ width:"220px" }}
            >
              <div
                className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                style={{
                  background: "linear-gradient(135deg, #f97316, #eab308)"
                }}
              />

              <div className="position-relative z-1">

                <div
                  className="d-flex align-items-center justify-content-center mb-3 rounded-3 "
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "rgba(249, 115, 22, 0.1)",
                    border: "#f97316 solid 1px"
                  }}
                >
                  <i className="bi bi-sliders fs-5 text-orange"></i>
                </div>

                <h3 className="fw-bold fs-5 text-white mb-1">
                  تقنيات
                </h3>

                <p className="small text-secondary mb-0">
                  5 مقالة
                </p>

                <div
                  className="position-absolute top-0 start-0 m-4 rounded-circle d-flex align-items-center justify-content-center opacity-0"
                  style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#262626"
                  }}
                >
                  <i className="bi bi-arrow-left text-white"></i>
                </div>

              </div>
            </a>


            {/* معدات */}
            <a
              className="position-relative d-block p-4 rounded-4 bg-black border border-secondary overflow-hidden text-decoration-none"
              href="/blog?category=معدات"
              data-discover="true"
              style={{ width:"220px" }}
            >
              <div
                className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                style={{
                  background: "linear-gradient(135deg, #f97316, #eab308)"
                }}
              />

              <div className="position-relative z-1">

                <div
                  className="d-flex align-items-center justify-content-center mb-3 rounded-3 "
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "rgba(249, 115, 22, 0.1)",
                    border: "#f97316 solid 1px"
                  }}
                >
                  <i className="bi bi-camera fs-5 text-orange"></i>
                </div>

                <h3 className="fw-bold fs-5 text-white mb-1">
                  معدات
                </h3>

                <p className="small text-secondary mb-0">
                  3 مقالة
                </p>

                <div
                  className="position-absolute top-0 start-0 m-4 rounded-circle d-flex align-items-center justify-content-center opacity-0"
                  style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#262626"
                  }}
                >
                  <i className="bi bi-arrow-left text-white"></i>
                </div>

              </div>
            </a>

          </div>
        </div>
      </section>
    </>
  )
}
