import PageBanner from "../components/PageBanner.jsx";
import BlogCarousel from "../components/pages/BlogCarousel.jsx";
import News from "../components/home/News.jsx";

export default function BlogGrid() {
  return (
    <>
      <PageBanner title="Our Blog" />

      {/* carousel interaktif untuk semua artikel */}
      <section className="section">
        <div className="container">
          <BlogCarousel />
        </div>
      </section>

      {/* "Blogs & News" - komponen News milik Home dipakai ulang tanpa diubah */}
      <News />
    </>
  );
}
