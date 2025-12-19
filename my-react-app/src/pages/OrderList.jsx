import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./OrderList.css";
import { getOrders, deleteOrder } from "../services/basketApi";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const allOrders = getOrders();
      setOrders(allOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Вы уверены, что хотите отменить этот заказ?")) {
      deleteOrder(id);
      const updatedOrders = getOrders();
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

  return (
    <div className="order-list-page">
      <section className="container py-5">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h1 className="h2 text-success fw-bold">Мои заказы</h1>
          <Link className="btn btn-outline-success" to="/">
            ← Вернуться к постам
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
              <h3 className="text-white mb-3">Заказов пока нет</h3>
              <p className="text-white-50 mb-4">Оформите первый заказ, чтобы увидеть его здесь</p>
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
                          <h3 className="h4 text-white mb-0">{order.id}</h3>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="order-info-section">
                          <p className="text-white mb-1 fw-bold">{order.customerName}</p>
                          <p className="text-white-50 small mb-0">{order.email}</p>
                          <p className="text-white-50 small mb-0">{order.phone}</p>
                        </div>
                      </div>
                      <div className="col-md-2">
                        <div className="order-status-section">
                          {getStatusBadge(order.status)}
                          <p className="text-white-50 small mt-2 mb-0">
                            {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                          </p>
                        </div>
                      </div>
                      <div className="col-md-2 text-center">
                        <p className="text-white-50 small mb-1">Товаров:</p>
                        <p className="text-white fw-bold mb-0">{order.items?.length || 0}</p>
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

