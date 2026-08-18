import './RecentArticals.css'

export default function RecentArticals() {
  return (

    <>
      <section className="py-5 bg-black position-relative overflow-hidden">
        {/* <div className=" bg-danger rounded-circle  circle" /> */}
        <div className="position-relative container px-3 px-sm-4 px-lg-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end mb-5 gap-3">
            <div>
              <span className="section-label mb-4 f-12 text-orange fw-bold">
                <span className=" position-relative ">
                  {/* <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75 circle" /> */}
                  <span className="bg-orange circle rounded-circle" />
                </span>
                الأحدث
              </span>
              <h2 className="section-title text-white h1 fw-bold">أحدث المقالات</h2>
              <p className="section-subtitle max-w-lg text-secondary">محتوى جديد طازج من المطبعة</p>
            </div>
            <a
              className="text-orange d-inline-flex align-items-center gap-2 f-12 fw-semibold"
              href="/blog"
              data-discover="true"
            >
              عرض جميع المقالات
              <i className="bi bi-arrow-left f-12 fw-bold"></i>
            </a>
          </div>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 gap-4">
            <article
              className="card overflow-hidden bg-dark p-0 rounded-4"
              style={{ width: "330px", height: "420px"  }}
            >
              <a
                className="d-block"
                href="/blog/camera-settings-basics"
                data-discover="true"
              >
                <div className="position-relative overflow-hidden">
                  <img
                    alt="أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي"
                    className="w-100 object-fit-cover"
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=400&fit=crop"
                  />
                  <div className="position-absolute top-0 start-0 w-100 h-100 opacity-0" />
                  <div className="position-absolute top-0 end-0 m-3">
                    <span className="px-3 py-1 bg-opacity-75 bg-black rounded-pill f-10 text-white fw-bold ">
                      تقنيات
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="d-flex align-items-center gap-3 small text-secondary mb-3 f-12">
                    <span className="d-flex align-items-center gap-1">
                      <i className="bi bi-clock"></i>
                      7 دقائق للقراءة
                    </span>
                    <span className="rounded-circle bg-secondary" />
                    <span>٨ يناير ٢٠٢٦</span>
                  </div>
                  <h3 className="fs-6 fw-bold mb-3 lh-sm hh">
                    أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي
                  </h3>
                  <p className="text-secondary mb-4 small lh-base f-12">
                    افهم العلاقة بين فتحة العدسة وسرعة الغالق وحساسية ISO للتحكم
                    الكامل في صورك.
                  </p>
                  <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary pb-0 mb-0">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        alt="داود خالد"
                        className="rounded-circle object-fit-cover border border-secondary w-25"
                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
                      />
                      <div className='mt-1'>
                        <p className="f-12 fw-medium text-white pb-0 mb-0">داود خالد</p>
                        <p className="f-10 text-secondary">مدرب تصوير</p>
                      </div>
                    </div>
                    {/* <div className="rounded-circle bg-warning-subtle d-flex align-items-center justify-content-center border border-warning"> */}
                      {/* <svg
                        className="fs-6 text-orange-500 group-hover:text-white transition-colors duration-300 rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg> */}
                    {/* </div> */}
                  </div>
                </div>
              </a>
            </article>
             <article
              className="card overflow-hidden bg-dark p-0 rounded-4"
              style={{ width: "330px", height: "420px"  }}
            >
              <a
                className="d-block"
                href="/blog/camera-settings-basics"
                data-discover="true"
              >
                <div className="position-relative overflow-hidden">
                   <img
                    alt="قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية"
                    className="w-100 object-fit-cover"
                    src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop"
                  />
                  <div className="position-absolute top-0 start-0 w-100 h-100 opacity-0" />
                  <div className="position-absolute top-0 end-0 m-3">
                    <span className="px-3 py-1 bg-opacity-75 bg-black rounded-pill f-10 text-white fw-bold ">
                      تقنيات
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="d-flex align-items-center gap-3 small text-secondary mb-3 f-12">
                    <span className="d-flex align-items-center gap-1">
                      <i className="bi bi-clock"></i>
                      9 دقائق للقراءة
                    </span>
                    <span className="rounded-circle bg-secondary" />
                    <span>٥ يناير ٢٠٢٦</span>
                  </div>
                  <h3 className="fs-6 fw-bold mb-3 lh-sm hh">
                    قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية
                  </h3>
                  <p className="text-secondary mb-4 small lh-base f-12">
                    تعلم قواعد التكوين الأساسية التي يستخدمها المصورون المحترفون
                    لإنشاء صور مؤثرة بصرياً.
                  </p>
                  <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary pb-0 mb-0">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        alt="ليث محمود"
                        className="rounded-circle object-fit-cover border border-secondary w-25"
                        src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face"
                      />
                      <div className='mt-1'>
                        <p className="f-12 fw-medium text-white pb-0 mb-0">ليث محمود</p>
                        <p className="f-10 text-secondary">فنان بصري</p>
                      </div>
                    </div>
                   
                  </div>
                </div>
              </a>
            </article>
             <article
              className="card overflow-hidden bg-dark p-0 rounded-4"
              style={{ width: "330px", height: "420px"  }}
            >
              <a
                className="d-block"
                href="/blog/camera-settings-basics"
                data-discover="true"
              >
                <div className="position-relative overflow-hidden">
                  <img
                    alt="تصوير الهاتف المحمول: كيف تلتقط صوراً احترافية بهاتفك"
                    className="w-100 object-fit-cover"
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop"
                  />
                  <div className="position-absolute top-0 start-0 w-100 h-100 opacity-0" />
                  <div className="position-absolute top-0 end-0 m-3">
                    <span className="px-3 py-1 bg-opacity-75 bg-black rounded-pill f-10 text-white fw-bold ">
                      معدات
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="d-flex align-items-center gap-3 small text-secondary mb-3 f-12">
                    <span className="d-flex align-items-center gap-1">
                      <i className="bi bi-clock"></i>
                      8 دقائق للقراءة
                    </span>
                    <span className="rounded-circle bg-secondary" />
                    <span>٣ يناير ٢٠٢٦</span>
                  </div>
                  <h3 className="fs-6 fw-bold mb-3 lh-sm hh">
                    تصوير الهاتف المحمول: كيف تلتقط صوراً احترافية بهاتفك
                  </h3>
                  <p className="text-secondary mb-4 small lh-base f-12">
                    اكتشف كيف تحول هاتفك الذكي إلى أداة تصوير قوية مع هذه النصائح
                    والتقنيات.
                  </p>
                  <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary pb-0 mb-0">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        alt="جمال عبدالله"
                        className="rounded-circle object-fit-cover border border-secondary w-25"
                        src="https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&crop=face"
                      />
                      <div className='mt-1'>
                        <p className="f-12 fw-medium text-white pb-0 mb-0">جمال عبدالله</p>
                        <p className="f-10 text-secondary">مصور ومراجع تقني</p>
                      </div>
                    </div>
                   
                  </div>
                </div>
              </a>
            </article>
           
            
          </div>
        </div>
      </section>
    </>
  )
}
