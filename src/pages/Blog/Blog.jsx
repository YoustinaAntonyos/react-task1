import { useMemo, useState } from "react";
import Discover from "../../componenties/Discover/Discover";
import Footer from "../../componenties/Footer/Footer";
import Gallary from "../../componenties/Gallary/Gallary";
import Navbar from "../../componenties/Navbar/Navbar";
import NavBlog from "../../componenties/NavBlog/NavBlog";
import { blogPosts, categories } from "../../data/blogPosts";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "all" || post.category === selectedCategory;

      const matchesSearch =
        query === "" ||
        `${post.title} ${post.excerpt} ${post.category} ${post.author.name}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <>
      <Navbar />
      <Discover />
      <NavBlog
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <Gallary posts={filteredPosts} />
      <Footer />
    </>
  );
}
