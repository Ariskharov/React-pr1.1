import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./BasketDetail.css";
import { getBasketItems, updateBasketItem, removeFromBasket } from "../services/basketApi";

export default function BasketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const items = getBasketItems();
      const found = items.find(i => i.id === Number(id));
      setItem(found);
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [id]);

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0) {
      updateBasketItem(Number(id), { quantity: newQuantity });
      const items = getBasketItems();
      const updated = items.find(i => i.id === Number(id));
      setItem(updated);
    }
  };

  const handleRemove = () => {
    if (window.confirm("Удалить товар из корзины?")) {
      removeFromBasket(Number(id));
      navigate("/basket");
    }
  };

  if (isLoading) {
    return (
      <div className="container text-center py-5 text-white-50">
        <div className="spinner-grow text-success mb-3" role="status" />
        <p className="mb-0">Загружаем детали товара...</p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="container text-center py-5">
        <div className="basket-detail-card">
          <h2 className="text-white mb-3">Товар не найден</h2>
          <Link className="btn btn-success" to="/basket">
            Вернуться в корзину
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="basket-detail container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="basket-detail-card">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1 className="h2 text-success fw-bold">{item.name || item.title}</h1>
              <Link className="btn btn-outline-light" to="/basket">
                ← Назад
              </Link>
            </div>

            <div className="basket-detail-content">
              <p className="text-white-50 mb-4">{item.description || item.body}</p>

              <div className="basket-detail-info">
                <div className="info-row">
                  <span className="label">Цена за единицу:</span>
                  <span className="value text-success">{item.price} сом</span>
                </div>
                <div className="info-row">
                  <span className="label">Количество:</span>
                  <div className="d-flex align-items-center gap-3">
                    <button
                      className="btn btn-outline-success"
                      onClick={() => handleQuantityChange(item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="text-white fw-bold fs-5">{item.quantity}</span>
                    <button
                      className="btn btn-outline-success"
                      onClick={() => handleQuantityChange(item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="info-row">
                  <span className="label">Общая стоимость:</span>
                  <span className="value text-success h4">
                    {(item.price * item.quantity).toFixed(2)} сом
                  </span>
                </div>
                <div className="info-row">
                  <span className="label">Добавлено:</span>
                  <span className="value text-white-50">
                    {new Date(item.addedAt).toLocaleDateString('ru-RU')}
                  </span>
                </div>
              </div>

              <div className="d-flex gap-3 mt-4">
                <Link className="btn btn-success btn-lg flex-grow-1" to="/create-order">
                  Оформить заказ
                </Link>
                <button
                  className="btn btn-outline-danger btn-lg"
                  onClick={handleRemove}
                >
                  Удалить из корзины
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

