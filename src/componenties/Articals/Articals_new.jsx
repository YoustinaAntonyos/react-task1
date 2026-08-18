import './Articals.css';
import { blogPosts } from '../../data/blogPosts';

export default function Articals() {
  // Filter featured articles only
  const featuredArticles = blogPosts.filter(post => post.featured);

  return (
    <>
      <section className="py-5 py-lg-5 bg-black position-relative overflow-hidden">
        <div className="position-absolute top-0 end-0 w-33 h-100 bg-gradient-to-l from-orange-500/5 to-transparent" />
        <div className="position-relative container px-3 px-sm-4 px-lg-5">
          {/* Section Header */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end mb-5 gap-3">
            <div>
              <span className="section-label mb-3 text-orange f-12 fw-bold">
                <span className="position-relative d-flex ms-2">
                  <span className="circle bg-orange opacity-75 rounded-circle" />
                </span>
                مميز
              </span>
              <h2 className="section-title text-white h1 fw-bold">مقالات مختارة</h2>
              <p className="section-subtitle  text-secondary">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <a
              className="d-inline-flex align-items-center gap-2 px-4 py-2 bg-orange text-white rounded-3 fw-medium f-12 text-decoration-none"
              href="/blog"
              data-discover="true"
            >
              عرض الكل
              <svg
                className="w-10"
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
              </svg>
            </a>
          </div>

          {/* Articles List */}
          <div className="d-flex flex-column gap-4">
            {featuredArticles.map((article, index) => (
              <article
                key={article.id}
                className="position-relative bg-black rounded-4 overflow-hidden border border-secondary"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <a
                  className="d-block"
                  href={`/blog/${article.slug}`}
                  data-discover="true"
                >
                  <div className="row g-0">
                    {/* Image Section */}
                    <div className="position-relative col-md-6 overflow-hidden ">
                      <img
                        alt={article.title}
                        className="w-100 h-100 object-fit-cover"
                        src={article.image}
                      />
                      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-0" />
                      {article.featured && (
                        <div className="position-absolute top-0 end-0 m-3">
                          <span className="d-inline-flex align-items-center gap-1 px-3 py-2 bg-spicial text-white fw-semibold f-12 rounded-pill">
                            <svg
                              className="f-12"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            مميز
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content Section */}
                    <div className="col-md-6 p-4 p-lg-5 d-flex flex-column justify-content-center bg-dark">
                      {/* Category and Read Time */}
                      <div className="d-flex align-items-center gap-3 mb-3">
                        <span className="px-3 py-1 text-orange text-decoration-none f-12 fw-semibold rounded-pill border-orange">
                          {article.category}
                        </span>
                        <span className="d-flex align-items-center gap-1 text-decoration-none small text-secondary">
                          <i className="bi bi-clock"></i>
                          {article.readTime}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="text-2xl md:text-3xl font-bold mb-3 text-main">
                        {article.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="text-secondary mb-4 lh-base">
                        {article.excerpt}
                      </p>

                      {/* Footer: Author and CTA */}
                      <div className="d-flex align-items-center justify-content-between mt-auto">
                        <div className="d-flex align-items-end position-relative">
                          <div className="relative">
                            <img
                              alt={article.author.name}
                              className="rounded-circle object-fit-cover shadow w-50"
                              src={article.author.avatar}
                            />
                          </div>
                          <div className='position-absolute start--1'>
                            <p className="f-12 fw-semibold text-white mb-0 pb-0">
                              {article.author.name}
                            </p>
                            <p className="f-10 text-secondary">{article.date}</p>
                          </div>
                        </div>
                        <span className="d-inline-flex align-items-center gap-2 text-orange fw-semibold f-12">
                          اقرأ المقال
                          <svg
                            className="w-10 text-orange"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
