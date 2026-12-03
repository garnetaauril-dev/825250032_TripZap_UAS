import { Link } from "react-router-dom";
import Pic from "./Pic.jsx";
import { pageBannerImage } from "../data/data.js";

// Banner kecil di atas halaman turunan: gambar yacht + overlay gelap,
// judul serif putih di tengah, dan breadcrumb "Home > Judul".
export default function PageBanner({ title }) {
  return (
    <section className="page-banner">
      <Pic name={pageBannerImage} alt="" className="page-banner-image" />
      <div className="page-banner-overlay" />
      <div className="page-banner-content">
        <h1>{title}</h1>
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <i className="fa-solid fa-angle-right" />
          <span>{title}</span>
        </nav>
      </div>
    </section>
  );
}
