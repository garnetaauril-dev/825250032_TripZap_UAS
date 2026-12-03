import Pic from "../Pic.jsx";
import { yachtSpecification } from "../../data/data.js";

// Kartu vertikal: foto di atas, lokasi + rating, judul serif, spesifikasi, harga
export default function YachtCard({ yacht }) {
  return (
    <article className="yacht-card">
      <div className="yacht-card-image">
        <Pic name={yacht.img} alt={yacht.name} />
        {yacht.hasStar && <i className="fa-solid fa-star yacht-card-star" />}
      </div>
      <div className="yacht-card-body">
        <div className="yacht-card-meta">
          <small>{yacht.location}</small>
          <span>{yacht.rating}</span>
        </div>
        <h4>{yacht.name}</h4>
        <p>{yachtSpecification}</p>
        <strong className="yacht-card-price">${yacht.price} / week</strong>
      </div>
    </article>
  );
}
