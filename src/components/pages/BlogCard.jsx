import Pic from "../Pic.jsx";

// Kartu artikel: foto, label penulis, judul serif, tautan Read More
export default function BlogCard({ article }) {
  return (
    <article className="blog-grid-card">
      <div className="blog-grid-card-image">
        <Pic name={article.img} alt={article.title} />
      </div>
      <div className="blog-grid-card-body">
        <small>tripzap</small>
        <h5>{article.title}</h5>
        <a href="#" onClick={(event) => event.preventDefault()}>
          Read More <i className="fa-solid fa-arrow-right" />
        </a>
      </div>
    </article>
  );
}
