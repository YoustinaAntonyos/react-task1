import "./BlogMoreDetails.css";
import { blogPosts } from "../../data/blogPosts";

export default function BlogMoreDetails({ post }) {
  if (!post) return null;

  const blocks = post.content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  const intro = blocks[0] || post.excerpt;
  const sectionBlocks = blocks.slice(1);

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const sections = sectionBlocks.reduce((acc, block) => {
    if (block.startsWith("## ")) {
      acc.push({ heading: block.replace(/^##\s*/, ""), paragraphs: [] });
      return acc;
    }

    if (acc.length === 0) {
      acc.push({ heading: "معلومات إضافية", paragraphs: [] });
    }

    acc[acc.length - 1].paragraphs.push(block);
    return acc;
  }, []);

  return (
    <section className="bg-black">
      <div className="container py-5 px-5">
        <div className="row g-5">
          <div className="col-lg-8 order-2 order-lg-1">
            <div
              className="p-4 rounded-4 mb-5"
              style={{
                background: "linear-gradient(to right, rgba(249,115,22,0.1), rgba(234,179,8,0.05))",
                border: "1px solid rgba(249,115,22,0.2)",
              }}
            >
              <p className="fs-6 text-light lh-lg fst-italic mb-0">"{post.excerpt}"</p>
            </div>

            <div className="prose-custom">
              <p className="text-secondary lh-lg mb-4 fs-6">{intro}</p>

              {sections.map((section, index) => (
                <div key={`${section.heading}-${index}`}>
                  <h2
                    id={`section-${index}`}
                    className="text-white fs-4 fw-bold mt-5 mb-4 d-flex align-items-center gap-3"
                  >
                    <span
                      className="d-flex align-items-center justify-content-center rounded-3"
                      style={{
                        width: "40px",
                        height: "40px",
                        background: "rgba(249,115,22,0.1)",
                        border: "1px solid rgba(249,115,22,0.3)",
                      }}
                    >
                      <i className="bi bi-camera text-orange"></i>
                    </span>
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={`${section.heading}-${paragraphIndex}`}
                      className="text-secondary lh-lg mb-4 fs-6"
                    >
                      {paragraph.replace(/^##\s*/, "")}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div
              className="mt-5 p-4 rounded-4"
              style={{
                backgroundColor: "#111111",
                border: "1px solid #262626",
              }}
            >
              <div className="d-flex align-items-center gap-3 mb-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-3"
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "rgba(249,115,22,0.1)",
                    border: "1px solid rgba(249,115,22,0.3)",
                  }}
                >
                  <i className="bi bi-tags-fill text-orange fs-6"></i>
                </div>

                <h3 className="fw-bold text-white mb-0 fs-6">الوسوم</h3>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {post.tags.map((tag, tagIndex) => (
                  <span
                    key={`${tag}-${tagIndex}`}
                    className="px-3 py-2 f-12 rounded-pill text-secondary border border-secondary"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="col-lg-4 order-1 order-lg-2">
            <div className="p-4 rounded-4 mb-4" style={{ backgroundColor: "#111111", border: "1px solid #262626" }}>
              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="d-flex align-items-center justify-content-center rounded-3"
                  style={{
                    width: "35px",
                    height: "35px",
                    background: "rgba(249,115,22,0.1)",
                    border: "1px solid rgba(249,115,22,0.3)",
                  }}
                >
                  <i className="bi bi-list-task text-orange"></i>
                </div>
                <h3 className="fw-bold fs-6 text-white mb-0">محتويات المقال</h3>
              </div>

              <nav className="f-12 fw-bold">
                {sections.map((section, index) => (
                  <a
                    key={`${section.heading}-${index}`}
                    href={`#section-${index}`}
                    className="d-flex align-items-center gap-3 p-3 rounded-3 text-decoration-none sidebar-link"
                  >
                    <span className="toc-number">{index + 1}</span>
                    <span className="small">{section.heading}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="p-4 rounded-4" style={{ backgroundColor: "#111111", border: "1px solid #262626" }}>
              <div className="row g-3">
                <div className="col text-center p-3 rounded-3 bg-black">
                  <i className="bi bi-clock-fill text-orange fs-5 mb-2"></i>
                  <p className="text-white fw-bold mb-1">{post.readTime}</p>
                  <p className="text-secondary f-10 small mb-0">وقت القراءة</p>
                </div>

                <div className="col text-center p-3 rounded-3 bg-black">
                  <i className="bi bi-calendar text-orange fs-5 mb-2"></i>
                  <p className="text-white fw-bold small mb-1">{new Date(post.date).toLocaleDateString('ar-SA', { day: 'numeric', month: 'short' })}</p>
                  <p className="text-secondary f-10 small mb-0">تاريخ النشر</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-5 pt-5" style={{ borderTop: "1px solid #262626" }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="d-flex align-items-center gap-3">
              <span
                className="d-flex align-items-center justify-content-center rounded-4"
                style={{
                  width: "48px",
                  height: "48px",
                  background: "rgba(249,115,22,0.1)",
                  border: "1px solid rgba(249,115,22,0.3)",
                }}
              >
                <i className="bi bi-images text-orange fs-5"></i>
              </span>

              <div>
                <h2 className="h5 fw-bold text-white mb-1">مقالات قد تعجبك</h2>
                <p className="text-secondary f-12 small mb-0">استكشف المزيد من المحتوى المميز</p>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {relatedPosts.map((related) => (
              <div key={related.id} className="col-sm-6 col-lg-4">
                <a href={`/blog/${related.slug}`} className="article-card d-block text-decoration-none rounded-4 overflow-hidden">
                  <div className="position-relative overflow-hidden">
                    <img src={related.image} alt={related.title} className="w-100 article-image" />
                    <div className="image-overlay"></div>
                    <span className="position-absolute top-0 end-0 m-3 badge bg-orange f-10 rounded-pill">
                      {related.category}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="fs-6 fw-bold text-white article-title mb-3">{related.title}</h3>
                    <div className="d-flex justify-content-between align-items-center text-secondary small">
                      <span className="d-flex align-items-center gap-2 f-12">
                        <img
                          src={related.author.avatar}
                          alt={related.author.name}
                          className="rounded-circle"
                          style={{ width: "24px", height: "24px", objectFit: "cover" }}
                        />
                        {related.author.name}
                      </span>
                      <span className="f-12">{related.readTime}</span>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

//               </div>

//               {/* Card 3 */}
//               <div className="col-sm-6 col-lg-4">

//                 <a
//                   href="/blog/flash-photography-basics"
//                   className="article-card d-block text-decoration-none rounded-4 overflow-hidden"
//                 >

//                   <div className="position-relative overflow-hidden">

//                     <img
//                       src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=400&fit=crop"
//                       alt="أساسيات التصوير بالفلاش: تحكم كامل في الإضاءة"
//                       className="w-100 article-image"
//                     />

//                     <div className="image-overlay"></div>

//                     <span className="position-absolute top-0 end-0 m-3 badge bg-orange f-10 rounded-pill">
//                       إضاءة
//                     </span>

//                   </div>

//                   <div className="p-4">

//                     <h3 className="fs-6 fw-bold text-white article-title mb-3">
//                       أساسيات التصوير بالفلاش: تحكم كامل في الإضاءة
//                     </h3>

//                     <div className="d-flex justify-content-between align-items-center text-secondary small">

//                       <span className="d-flex align-items-center gap-2 f-12">

//                         <img
//                           src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=100&h=100&fit=crop&crop=face"
//                           alt="ماجد القحطاني"
//                           className="rounded-circle"
//                           style={{
//                             width: "24px",
//                             height: "24px",
//                             objectFit: "cover",
//                           }}
//                         />

//                         ماجد القحطاني

//                       </span>

//                       <span className="f-12">
//                         8 دقائق للقراءة
//                       </span>

//                     </div>

//                   </div>

//                 </a>

//               </div>

//             </div>

//           </div>

//         </div>
//       </section>

//     </>
//   )
// }
