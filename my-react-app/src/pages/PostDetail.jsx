import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./PostDetail.css";
import minecraftPosts from "./minecraftPosts.json";
import { addToBasket } from "../services/basketApi";
import { useAuth } from "../context/AuthContext";

export default function PostDetail() {
  const { id } = useParams();
  const numericId = Number(id);
  const [postEntry, setPostEntry] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = minecraftPosts.find((p) => p.id === numericId) || null;
      setPostEntry(found);
    }, 300);

    return () => clearTimeout(timer);
  }, [numericId]);

  const productImages = [
    "/imagn/1-800x800.jpg",
    "/imagn/11340652-2594464863696730.avif",
    "/imagn/376261-minecraft-plush-toys.jpg",
    "/imagn/81PMoblnJYL._SL1500_.jpg",
    "/imagn/81Tz4mNu4zL._SL1500_.jpg",
    "/imagn/91irpel8MDL._SL1500_.jpg",
    "/imagn/a2b23715dda53a3da49bd3bd4bb2d7816351adab.avif",
    "/imagn/f891729d-d336-4a38-919d-9730a8f08d48.avif",
    "/imagn/images.jpg"
  ];


  if (!postEntry) {
    return (
      <div className="container text-center py-5 text-white-50">
        <div className="spinner-grow text-success mb-3" role="status" />
        <p className="mb-0">Загружаем информацию о товаре...</p>
      </div>
    );
  }

  const productImage = productImages[(numericId - 1) % productImages.length];

  const totalPosts = minecraftPosts.length;
  const prevId = Number(id) <= 1 ? totalPosts : Number(id) - 1;
  const nextId = Number(id) >= totalPosts ? 1 : Number(id) + 1;

  const handleAddToBasket = () => {
    if (!user) {
      alert("Чтобы сделать заказ, необходимо зарегистрироваться или войти в систему!");
      navigate('/login');
      return;
    }

    const item = {
      id: postEntry.id,
      name: postEntry.title,
      description: postEntry.body,
      price: postEntry.price,
      quantity: 1
    };
    addToBasket(item, user.email);
    alert("Товар добавлен в корзину!");
  };

  return (
    <div className="post-detail-container position-relative">
      <Link
        to={`/post/${prevId}`}
        className="nav-side-btn prev-btn"
        title="Предыдущий товар"
      >
        ‹
      </Link>
      <Link
        to={`/post/${nextId}`}
        className="nav-side-btn next-btn"
        title="Следующий товар"
      >
        ›
      </Link>

      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <article className="card detail-card border-0 glass-panel overflow-hidden">
              <div className="row g-0">
                <div className="col-md-5">
                  <div className="detail-image-container h-100" style={{ minHeight: "400px", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img
                      src={productImage}
                      alt={postEntry.title}
                      className="w-100 h-100"
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                </div>
                <div className="col-md-7">
                  <div className="card-body p-md-5 h-100 d-flex flex-column justify-content-center">
                    <p className="text-uppercase text-success small fw-semibold mb-2">
                      Товар #{postEntry.id}
                    </p>
                    <h1 className="detail-title">{postEntry.title}</h1>
                    <p className="detail-text">{postEntry.body}</p>
                    <div className="detail-badges mt-4">
                      <span className="badge text-bg-success me-2">
                        {postEntry.category}
                      </span>
                      <span className="text-success fw-bold ms-3">
                        {postEntry.price} сом
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <div className="d-flex justify-content-start align-items-center mt-4 flex-wrap gap-3">
              <Link className="btn btn-outline-success" to="/">
                ← Вернуться к покупкам
              </Link>
              <button className="btn btn-success" onClick={handleAddToBasket}>
                🛒 Добавить в корзину
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}