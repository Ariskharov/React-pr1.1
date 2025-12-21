import { useMemo, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./PostList.css";
import minecraftPosts from "./minecraftPosts.json";
import { addToBasket } from "../services/basketApi";
import { useAuth } from "../context/AuthContext";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {

    const timer = setTimeout(() => {
      setPosts(minecraftPosts);
      setIsLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const curatedPosts = useMemo(() => posts.slice(0, 9), [posts]);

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

  const handleAddToBasket = (post) => {
    if (!user) {
      alert("Чтобы сделать заказ, необходимо зарегистрироваться или войти в систему!");
      navigate('/login');
      return;
    }

    const item = {
      id: post.id,
      name: post.title,
      description: post.body,
      price: post.price,
      quantity: 1
    };
    addToBasket(item, user.email);
    alert("Товар добавлен в корзину!");
  };

  return (
    <div className="post-list-page">
      <section className="hero-section text-center py-5 mb-4" style={{ color: 'var(--app-text)' }}>
        <div className="container">
          <h1 className="display-5 fw-bold mb-3">
            Собери свою легенду в реальном мире
          </h1>
          <p className="lead mx-auto hero-subtitle" style={{ opacity: 0.7 }}>
            Лучшие товары для истинных фанатов: редкие наборы LEGO, качественный плюшевый мерч и
            коллекционные книги. Добавь частичку Minecraft в свой реальный мир!
          </p>
          <div className="d-flex gap-3 justify-content-center mt-4 flex-wrap">
            <a
              className="btn btn-success btn-lg px-4"
              href="https://www.minecraft.net/ru-ru/article"
              target="_blank"
              rel="noreferrer"
            >
              Мир Mojang
            </a>

          </div>
        </div>
      </section>

      <section className="container pb-5">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
          <div>
            <h2 className="h3 text-success fw-bold mb-1">Мерч сообщества</h2>
            <p className="opacity-75 mb-0">
              {isLoading ? "Загружаем товары..." : `Доступно ${curatedPosts.length} позиций.`}
            </p>
          </div>
        </div>

        {isLoading && (
          <div className="text-center opacity-75 py-5">
            <div className="spinner-border text-success mb-3" role="status" />
            <p className="mb-0">Растущие бамбуковые сервера... Подождите чуть-чуть.</p>
          </div>
        )}

        {!isLoading && (
          <div className="row g-4">
            {curatedPosts.map((post, index) => (
              <div className="col-sm-6 col-lg-4" key={post.id}>
                <article className="card h-100 minecraft-card border-0 shadow">
                  <div className="card-img-top" style={{ height: "200px", overflow: "hidden", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img
                      src={productImages[index % productImages.length]}
                      alt={post.title}
                      className="w-100 h-100"
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                  <div className="card-body d-flex flex-column">
                    <span className="text-uppercase text-success small fw-semibold mb-2">
                      #{post.id.toString().padStart(3, "0")}
                    </span>
                    <h3 className="card-title h5 mb-2" style={{ color: 'var(--app-text)' }}>{post.title}</h3>
                    <div className="d-flex flex-column gap-2 mt-auto">
                      <div className="d-flex align-items-center justify-content-between">
                        <span className="badge text-bg-success-subtle text-success fw-semibold">
                          {post.category}
                        </span>
                        <span className="text-success fw-bold">
                          {post.price} сом
                        </span>
                      </div>
                      <div className="d-flex gap-2">
                        <Link className="btn btn-success btn-sm flex-grow-1" to={`/post/${post.id}`}>
                          Читать подробнее
                        </Link>
                        <button
                          className="btn btn-outline-success btn-sm"
                          onClick={() => handleAddToBasket(post)}
                          title="Добавить в корзину"
                        >
                          🛒
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}