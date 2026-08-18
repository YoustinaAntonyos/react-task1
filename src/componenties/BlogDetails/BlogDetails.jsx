import "./BlogDetails.css"

export default function BlogDetails({ post }) {
    if (!post) return null;

    const formattedDate = new Date(post.date).toLocaleDateString('ar-SA', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return (
        <>
            <div className="article-hero position-relative overflow-hidden bg-black pt-5 mt-5">
                <img
                    alt={post.title}
                    className="article-hero-image position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                    src={post.image}
                />

                <div className="article-overlay position-absolute top-0 start-0 w-100 h-100" />
                <div className="article-overlay-right position-absolute top-0 start-0 w-100 h-100" />

                <div className="position-absolute top-0 start-0 w-100 p-4">
                    <nav className="article-breadcrumb d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill">
                        <a className="breadcrumb-link" href="/" data-discover="true">
                            <i className="bi bi-house-fill"></i>
                        </a>

                        <i className="bi bi-chevron-left breadcrumb-separator"></i>

                        <a className="breadcrumb-link" href="/blog" data-discover="true">
                            المدونة
                        </a>

                        <i className="bi bi-chevron-left breadcrumb-separator"></i>

                        <span className="breadcrumb-category text-truncate">{post.category}</span>
                    </nav>
                </div>

                <div className="position-absolute bottom-0 start-0 w-100 p-4 p-md-5">
                    <div className="container article-content">
                        <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                            <a
                                className="article-category px-3 py-2 rounded-pill text-white text-decoration-none fw-bold"
                                href={`/blog?category=${encodeURIComponent(post.category)}`}
                                data-discover="true"
                            >
                                {post.category}
                            </a>

                            <div className="d-flex align-items-center gap-4 article-meta">
                                <span className="d-flex align-items-center gap-2">
                                    <i className="bi bi-calendar3"></i>
                                    {formattedDate}
                                </span>

                                <span className="d-flex align-items-center gap-2">
                                    <i className="bi bi-clock"></i>
                                    {post.readTime}
                                </span>
                            </div>
                        </div>

                        <h1 className="article-title text-white fw-bold mb-4">{post.title}</h1>

                        <div className="article-author d-flex align-items-center gap-3 p-3">
                            <img
                                alt={post.author.name}
                                className="author-image rounded-circle object-fit-cover"
                                src={post.author.avatar}
                            />

                            <div>
                                <p className="fw-bold text-white mb-1">{post.author.name}</p>
                                <p className="small author-job mb-0">{post.author.role}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
