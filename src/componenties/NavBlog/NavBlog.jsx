
export default function NavBlog({
    categories = [],
    selectedCategory = "all",
    onSelectCategory = () => {},
    searchTerm = "",
    onSearchChange = () => {},
}) {
    return (
        <div
            className="position-sticky top-6 z-3 bg-black border-bottom"
            style={{
                backdropFilter: "blur(20px)",
                backgroundColor: "rgba(10, 10, 10, 0.9)"
            }}
        >
            <div className="container px-3 px-sm-4 px-lg-5 py-3">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                    <div className="position-relative w-100" style={{ maxWidth: "320px" }}>
                        <input
                            placeholder="ابحث في المقالات..."
                            className="input-dark w-100 px-4 py-3 pe-5 f-12 rounded-3 bg-black"
                            type="text"
                            value={searchTerm}
                            onChange={(event) => onSearchChange(event.target.value)}
                        />

                        <i
                            className="bi bi-search position-absolute f-12 text-secondary"
                            style={{
                                left: "16px",
                                top: "50%",
                                transform: "translateY(-50%)"
                            }}
                        ></i>
                    </div>

                    <div className="d-flex flex-wrap justify-content-center gap-2">
                        <button
                            type="button"
                            onClick={() => onSelectCategory("all")}
                            className={`px-3 py-2 rounded-3 small fw-medium f-12 border ${
                                selectedCategory === "all"
                                    ? "text-white border-0"
                                    : "text-secondary bg-black border border-secondary"
                            }`}
                            style={
                                selectedCategory === "all"
                                    ? { background: "linear-gradient(to right, #f97316, #ea580c)" }
                                    : undefined
                            }
                        >
                            جميع المقالات
                        </button>

                        {categories.map((category) => (
                            <button
                                key={category.name}
                                type="button"
                                onClick={() => onSelectCategory(category.name)}
                                className={`px-3 py-2 rounded-3 f-12 small fw-medium ${
                                    selectedCategory === category.name
                                        ? "text-white border-0"
                                        : "text-secondary bg-black border border-secondary"
                                }`}
                                style={
                                    selectedCategory === category.name
                                        ? { background: "linear-gradient(to right, #f97316, #ea580c)" }
                                        : undefined
                                }
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
