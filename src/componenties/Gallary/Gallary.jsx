export default function Gallary({ posts = [] }) {
    const formattedPosts = posts.length ? posts : [];

    return (
        <div className="bg-black">
            <div className="container mx-auto px-3 px-sm-4 px-lg-5 py-5">
                <div className="mb-4 d-flex align-items-center justify-content-between">
                    <p className="text-secondary">
                        عرض <span className="fw-bold text-white">{formattedPosts.length}</span> مقالات
                    </p>
                    <div className="d-flex align-items-center gap-2">
                        <div className="d-flex align-items-center bg-black border border-dark rounded-4 p-1">
                            <button
                                type="button"
                                className="p-2 rounded-3 bg-orange text-white border-0"
                                title="عرض شبكي"
                            >
                                <i className="bi bi-grid fs-6"></i>
                            </button>
                            <button
                                type="button"
                                className="p-2 rounded-3 bg-black text-white border-0"
                                title="عرض قائمة"
                            >
                                <i className="bi bi-list fs-6"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 gap-5 mx-auto">
                    {formattedPosts.map((post) => (
                        <article
                            key={post.id}
                            className="card overflow-hidden bg-black border border-dark rounded-4 p-0"
                            style={{ width: "300px" }}
                        >
                            <a
                                className="d-block"
                                href={`/blog/${post.slug}`}
                                data-discover="true"
                            >
                                <div className="position-relative overflow-hidden" style={{ height: "208px" }}>
                                    <img
                                        alt={post.title}
                                        className="w-100 h-100 object-fit-cover"
                                        src={post.image}
                                    />
                                    <div className="position-absolute top-0 start-0 w-100 h-100 opacity-0" />
                                    <div className="position-absolute top-0 end-0 m-3">
                                        <span className="px-3 py-1 bg-dark text-white f-10 fw-semibold rounded-pill border border-secondary">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="d-flex align-items-center gap-3 f-10 text-secondary mb-3">
                                        <span className="d-flex align-items-center gap-1">
                                            <i className="bi bi-clock f-10"></i>
                                            {post.readTime}
                                        </span>
                                        <span className="rounded-circle bg-secondary" />
                                        <span>{new Date(post.date).toLocaleDateString("ar-SA", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric"
                                        })}</span>
                                    </div>
                                    <h3 className="fs-6 fw-bold text-main mb-3 ">{post.title}</h3>
                                    <p className="text-secondary mb-3 f-12">{post.excerpt}</p>
                                    <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary">
                                        <div className="d-flex align-items-center gap-3">
                                            <img
                                                alt={post.author.name}
                                                className="rounded-circle object-fit-cover border border-secondary w-25"
                                                src={post.author.avatar}
                                            />
                                            <div className="mt-3">
                                                <p className="small fw-medium text-white pb-0 mb-0 f-12">{post.author.name}</p>
                                                <p className="small text-secondary f-10">{post.author.role}</p>
                                            </div>
                                        </div>
                                        <div className="rounded-circle bg-black d-flex align-items-center justify-content-center border border-warning p-2">
                                            <i className="bi bi-chevron-left f-12 text-orange"></i>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </article>
                    ))}
                    {/* <article
                            key={post.id}
                            className="card overflow-hidden bg-black border border-dark rounded-4 p-0"
                            style={{ width: "300px" }}
                        >

                     <a
                            className="d-block"
                            href="/blog/mastering-golden-hour-photography"
                            data-discover="true"
                        >
                            <div className="position-relative overflow-hidden" style={{ height: "208px" }}>
                                 <img
                                    alt="قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية"
                                    className="w-100 h-100 object-fit-cover"
                                    src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop"
                                />
                                <div className="position-absolute top-0 start-0 w-100 h-100 opacity-0" />
                                <div className="position-absolute top-0 end-0 m-3">
                                    <span className="px-3 py-1 bg-dark text-white f-10 fw-semibold rounded-pill border border-secondary">
                                        تقنيات
                                    </span>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="d-flex align-items-center gap-3 f-10 text-secondary mb-3">
                                    <span className="d-flex align-items-center gap-1">
                                        <i class="bi bi-clock f-10"></i>
                                        9 دقائق للقراءة
                                    </span>
                                    <span className="rounded-circle bg-secondary" />
                                    <span>٥ يناير ٢٠٢٦</span>
                                </div>
                                <h3 className="fs-6 fw-bold text-main mb-3 ">
                                    قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية
                                </h3>
                                <p className="text-secondary mb-3 f-12">
                                    تعلم قواعد التكوين الأساسية التي يستخدمها المصورون المحترفون لإنشاء
                                    صور مؤثرة بصرياً.
                                </p>
                                <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary">
                                    <div className="d-flex align-items-center gap-3">
                                        <img
                                            alt="ليث محمود"
                                            className="rounded-circle object-fit-cover border border-secondary w-25"
                                            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face"
                                        />
                                        <div className="mt-3">
                                            <p className="small fw-medium text-white pb-0 mb-0 f-12">ليث محمود</p>
                                            <p className="small text-secondary f-10">فنان بصري</p>
                                        </div>
                                    </div>
                                    <div className="rounded-circle bg-black d-flex align-items-center justify-content-center border border-warning p-2">
                                        <i className="bi bi-chevron-left f-12 text-orange"></i>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </article> */}



                    <article
                        className="card overflow-hidden bg-black border border-dark rounded-4 p-0"
                        style={{ width: "300px" }}
                    >
                        <a
                            className="d-block"
                            href="/blog/mastering-golden-hour-photography"
                            data-discover="true"
                        >
                            <div className="position-relative overflow-hidden" style={{ height: "208px" }}>
                                 <img
                                    alt="تصوير الهاتف المحمول: كيف تلتقط صوراً احترافية بهاتفك"
                                    className="w-100 h-100 object-fit-cover"
                                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop"
                                />
                                <div className="position-absolute top-0 start-0 w-100 h-100 opacity-0" />
                                <div className="position-absolute top-0 end-0 m-3">
                                    <span className="px-3 py-1 bg-dark text-white f-10 fw-semibold rounded-pill border border-secondary">
                                        معدات
                                    </span>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="d-flex align-items-center gap-3 f-10 text-secondary mb-3">
                                    <span className="d-flex align-items-center gap-1">
                                        <i class="bi bi-clock f-10"></i>
                                        8 دقائق للقراءة
                                    </span>
                                    <span className="rounded-circle bg-secondary" />
                                    <span>٣ يناير ٢٠٢٦</span>
                                </div>
                                <h3 className="fs-6 fw-bold text-main mb-3 ">
                                    تصوير الهاتف المحمول: كيف تلتقط صوراً احترافية بهاتفك
                                </h3>
                                <p className="text-secondary mb-3 f-12">
                                    اكتشف كيف تحول هاتفك الذكي إلى أداة تصوير قوية مع هذه النصائح
                                    والتقنيات.
                                </p>
                                <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary">
                                    <div className="d-flex align-items-center gap-3">
                                        <img
                                            alt="جمال عبدالله"
                                            className="rounded-circle object-fit-cover border border-secondary w-25"
                                            src="https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&crop=face"
                                        />
                                        <div className="mt-3">
                                            <p className="small fw-medium text-white pb-0 mb-0 f-12">جمال عبدالله</p>
                                            <p className="small text-secondary f-10">مصور ومراجع تقني</p>
                                        </div>
                                    </div>
                                    <div className="rounded-circle bg-black d-flex align-items-center justify-content-center border border-warning p-2">
                                        <i className="bi bi-chevron-left f-12 text-orange"></i>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </article>



                    <div className="d-flex justify-content-center align-items-center gap-2 mt-5">
                    <button
                        disabled=""
                        className="p-2 px-3 rounded-3 border border-secondary bg-black text-secondary"
                    >
                        <i className="bi bi-chevron-right f-12"></i>
                    </button>
                    <div className="d-flex align-items-center gap-1">
                        <button className="px-3 py-2 rounded-3 f-12 fw-medium bg-orange text-white border-0">
                            1
                        </button>
                        <button className="border border-dark px-3 py-2 rounded-3 f-12 fw-medium text-white bg-black">
                            2
                        </button>
                        <button className="border border-dark px-3 py-2 rounded-3 f-12 fw-medium text-white bg-black">
                            3
                        </button>
                        <button className="border border-dark px-3 py-2 rounded-3 f-12 fw-medium text-white bg-black">
                            4
                        </button>
                        <button className="border border-dark px-3 py-2 rounded-3 f-12 fw-medium text-white bg-black">
                            5
                        </button>
                    </div>
                    <button className="p-2 px-3 rounded-3 border border-secondary bg-black text-white">
                        <i className="bi bi-chevron-left f-12"></i>
                    </button>
                </div>
                <p className="text-center text-secondary mt-3 f-12">صفحة 1 من 5</p>
            </div>
            </div>

                    
                
                
                
          </div>
    );
}
                       
                
        