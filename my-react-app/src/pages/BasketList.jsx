import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./BasketList.css";
import { getBasketItems, removeFromBasket, updateBasketItem } from "../services/basketApi";

export default function BasketList() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(getBasketItems());
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleRemove = (id) => {
    if (window.confirm("Удалить товар из корзины?")) {
      removeFromBasket(id);
      setItems(getBasketItems());
    }
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity > 0) {
      updateBasketItem(id, { quantity: newQuantity });
      setItems(getBasketItems());
    }
  };

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="basket-list-page">
      <section className="container py-5">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h1 className="h2 text-success fw-bold">Корзина</h1>
          <Link className="btn btn-outline-success" to="/">
            ← Вернуться к постам
          </Link>
        </div>

        {isLoading && (
          <div className="text-center text-white-50 py-5">
            <div className="spinner-border text-success mb-3" role="status" />
            <p className="mb-0">Загружаем корзину...</p>
          </div>
        )}

        {!isLoading && items.length === 0 && (
          <div className="text-center py-5">
            <div className="basket-empty-card">
              <h3 className="text-white mb-3">Корзина пуста</h3>
              <p className="text-white-50 mb-4">Добавьте товары в корзину</p>
              <Link className="btn btn-success btn-lg" to="/">
                Перейти к постам
              </Link>
            </div>
          </div>
        )}

        {!isLoading && items.length > 0 && (
          <>
            <div className="row g-4 mb-4">
              {items.map((item) => (
                <div className="col-12" key={item.id}>
                  <div className="basket-item-card">
                    <div className="row g-3 align-items-center">
                      <div className="col-md-6">
                        <h3 className="h5 text-white mb-2">{item.name || item.title}</h3>
                        <p className="text-white-50 mb-0">{item.description || item.body}</p>
                      </div>
                      <div className="col-md-2">
                        <div className="d-flex align-items-center gap-2">
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="text-white fw-bold">{item.quantity}</span>
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="col-md-2 text-end">
                        <p className="text-success h5 mb-0">
                          {(item.price * item.quantity).toFixed(2)} сом
                        </p>
                        <small className="text-white-50">{item.price} сом за шт.</small>
                      </div>
                      <div className="col-md-2 text-end">
                        <Link
                          className="btn btn-sm btn-outline-info me-2"
                          to={`/basket/${item.id}`}
                        >
                          Детали
                        </Link>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleRemove(item.id)}
                        >
                          Удалить
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="basket-summary-card">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h3 className="h4 text-white mb-0">Итого</h3>
                  <p className="text-white-50 mb-0">Товаров: {items.length}</p>
                </div>
                <div className="col-md-4 text-end">
                  <p className="h3 text-success mb-2">{totalPrice.toFixed(2)} сом</p>
                  <Link className="btn btn-success btn-lg w-100" to="/create-order">
                    Оформить заказ
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

