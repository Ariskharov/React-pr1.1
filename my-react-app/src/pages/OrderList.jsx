import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./OrderList.css";
import { getOrders, deleteOrder } from "../services/basketApi";
import { useAuth } from "../context/AuthContext";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (user) {
        const allOrders = getOrders(user.email);
        setOrders(allOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      } else {
        setOrders([]);
      }
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [user]);

  const handleDelete = (id) => {
    if (window.confirm("Вы уверены, что хотите отменить этот заказ?")) {
      deleteOrder(id, user.email);
      const updatedOrders = getOrders(user.email);
      setOrders(updatedOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      alert("Заказ отменен");
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { text: "В обработке", class: "status-pending" },
      confirmed: { text: "Подтвержден", class: "status-confirmed" },
      shipped: { text: "Отправлен", class: "status-shipped" },
      delivered: { text: "Доставлен", class: "status-delivered" },
      cancelled: { text: "Отменен", class: "status-cancelled" }
    };
    const statusInfo = statusMap[status] || statusMap.pending;
    return (
      <span className={`badge status-badge ${statusInfo.class}`}>
        {statusInfo.text}
      </span>
    );
  };

  const calculateTotal = (items) => {
    return items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;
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

  return (
    <div className="order-list-page">
      <section className="container py-5">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h1 className="h2 text-success fw-bold">Мои заказы</h1>
          <Link className="btn btn-outline-success" to="/">
            ← Вернуться в магазин
          </Link>
        </div>

        {isLoading && (
          <div className="text-center text-white-50 py-5">
            <div className="spinner-border text-success mb-3" role="status" />
            <p className="mb-0">Загружаем заказы...</p>
          </div>
        )}

        {!isLoading && orders.length === 0 && (
          <div className="text-center py-5">
            <div className="order-empty-card">
              <h3 className="mb-3">Заказов пока нет</h3>
              <p className="opacity-75 mb-4">Оформите первый заказ, чтобы увидеть его здесь</p>
              <Link className="btn btn-success btn-lg" to="/basket">
                Перейти в корзину
              </Link>
            </div>
          </div>
        )}

        {!isLoading && orders.length > 0 && (
          <div className="row g-4">
            {orders.map((order) => {
              const totalPrice = calculateTotal(order.items);
              return (
                <div className="col-12" key={order.id}>
                  <div className="order-card">
                    <div className="row g-3 align-items-center">
                      <div className="col-md-3">
                        <div className="order-id-section">
                          <span className="text-success small fw-semibold">Заказ #</span>
                          <h3 className="h4 mb-0">{order.id}</h3>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="order-info-section">
                          <p className="mb-1 fw-bold">{order.customerName}</p>
                          <p className="opacity-75 small mb-0">{order.email}</p>
                          <p className="opacity-75 small mb-0">{order.phone}</p>
                        </div>
                      </div>
                      <div className="col-md-2">
                        <div className="order-status-section">
                          {getStatusBadge(order.status)}
                          <p className="opacity-75 small mt-2 mb-0">
                            {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                          </p>
                        </div>
                      </div>
                      <div className="col-md-2 text-center">
                        <div className="d-flex flex-wrap gap-1 justify-content-center mb-1">
                          {order.items?.map((item, idx) => (
                            <div key={idx} style={{ width: "30px", height: "30px", background: "#fff", borderRadius: "4px", overflow: "hidden" }}>
                              <img
                                src={productImages[(item.id - 1) % productImages.length]}
                                alt="item"
                                style={{ width: "100%", height: "100%", objectFit: "contain" }}
                              />
                            </div>
                          ))}
                        </div>
                        <p className="opacity-75 small mb-0">Товаров: {order.items?.length || 0}</p>
                      </div>
                      <div className="col-md-2 text-end">
                        <p className="text-success h5 mb-1">{totalPrice.toFixed(2)} сом</p>
                        <div className="d-flex gap-2 justify-content-end">
                          <Link
                            className="btn btn-sm btn-outline-info"
                            to={`/update-order/${order.id}`}
                          >
                            Подробнее
                          </Link>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(order.id)}
                          >
                            Отменить
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

