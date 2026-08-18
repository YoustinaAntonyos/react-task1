import { useParams } from 'react-router';
import Navbar from "./../../componenties/Navbar/Navbar"
import Footer from "./../../componenties/Footer/Footer"
import BlogDetails from "../../componenties/BlogDetails/BlogDetails"
import BlogMoreDetails from "../../componenties/BlogMoreDetails/BlogMoreDetails"
import { blogPosts } from '../../data/blogPosts';

export default function MoveDetails() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="bg-black text-white min-vh-100 d-flex align-items-center justify-content-center">
          <div className="text-center">
            <h2 className="mb-3">المقال غير موجود</h2>
            <a href="/blog" className="btn btn-warning">العودة إلى المدونة</a>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <BlogDetails post={post} />
      <BlogMoreDetails post={post} />
      <Footer />
    </>
  );
}
