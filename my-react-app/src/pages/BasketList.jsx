import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./BasketList.css";
import { getBasketItems, removeFromBasket, updateBasketItem } from "../services/basketApi";
import { useAuth } from "../context/AuthContext";

export default function BasketList() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [discount, setDiscount] = useState(0);
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (user) {
        setItems(getBasketItems(user.email));
        // Check for discount
        const storedDiscount = localStorage.getItem(`discount_${user.email}`);
        if (storedDiscount) {
          setDiscount(parseInt(storedDiscount, 10));
        }
      } else {
        setItems([]);
      }
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [user]);

  const handleRemove = (id) => {
    if (window.confirm("Удалить товар из корзины?")) {
      removeFromBasket(id, user.email);
      setItems(getBasketItems(user.email));
    }
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity > 0) {
      updateBasketItem(id, { quantity: newQuantity }, user.email);
      setItems(getBasketItems(user.email));
    }
  };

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

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const finalPrice = subtotal - (subtotal * appliedDiscount / 100);

  return (
    <div className="basket-list-page">
      <section className="container py-5">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h1 className="h2 text-success fw-bold">Корзина</h1>
          <Link className="btn btn-outline-success" to="/">
            ← Вернуться в магазин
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
              <h3 className="mb-3">Корзина пуста</h3>
              <p className="opacity-75 mb-4">Добавьте товары в корзину</p>
              <Link className="btn btn-success btn-lg" to="/">
                Перейти в магазин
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
                      {/* ... existing item render ... */}
                      <div className="col-md-6 d-flex align-items-center gap-3">
                        <div style={{ width: "80px", height: "80px", overflow: "hidden", background: "#fff", borderRadius: "8px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <img
                            src={productImages[(item.id - 1) % productImages.length]}
                            alt={item.name || item.title}
                            style={{ width: "100%", height: "100%", objectFit: "contain" }}
                          />
                        </div>
                        <h3 className="h5 mb-0">{item.name || item.title}</h3>
                      </div>
                      <div className="col-md-2">
                        <div className="d-flex align-items-center gap-2">
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="fw-bold">{item.quantity}</span>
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
                        <small className="opacity-75">{item.price} сом за шт.</small>
                      </div>
                      <div className="col-md-2 text-end">
                        <Link
                          className="btn btn-sm btn-outline-info me-2"
                          to={`/post/${item.id}`}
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
                <div className="col-md-6">
                  <h3 className="h4 mb-2">Итого</h3>
                  <p className="opacity-75 mb-0">Товаров: {items.length}</p>
                </div>
                <div className="col-md-6 text-end">
                  {appliedDiscount > 0 && (
                    <div className="mb-2 text-warning fw-bold">
                      Применена скидка {appliedDiscount}%!
                    </div>
                  )}
                  {discount > 0 && appliedDiscount === 0 && (
                    <button
                      className="btn btn-warning btn-sm mb-3"
                      onClick={() => setAppliedDiscount(discount)}
                    >
                      Применить скидку {discount}%
                    </button>
                  )}

                  {appliedDiscount > 0 ? (
                    <>
                      <p className="text-decoration-line-through text-muted mb-0">{subtotal.toFixed(2)} сом</p>
                      <p className="h3 text-success mb-2">{finalPrice.toFixed(2)} сом</p>
                    </>
                  ) : (
                    <p className="h3 text-success mb-2">{subtotal.toFixed(2)} сом</p>
                  )}

                  <Link
                    className="btn btn-success btn-lg w-100"
                    to="/create-order"
                    state={{ discount: appliedDiscount, subtotal: subtotal, finalPrice: finalPrice }}
                  >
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

