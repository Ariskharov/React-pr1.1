import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./UpdateOrder.css";
import { getOrderById, updateOrder, deleteOrder } from "../services/basketApi";

export default function UpdateOrder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "+996",
    address: "",
    comment: "",
    status: "pending"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const validatePhone = (phone) => {
    const phoneRegex = /^\+996\d{9}$/;
    const cleanedPhone = phone.replace(/\s|-/g, "");
    
    if (!phoneRegex.test(cleanedPhone)) {
      return "Номер должен быть в формате +996 XXX XX-XX-XX";
    }
    
    return "";
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = getOrderById(id);
      if (found) {
        setOrder(found);
        setFormData({
          customerName: found.customerName || "",
          email: found.email || "",
          phone: found.phone && found.phone.startsWith("+996") ? found.phone : "+996",
          address: found.address || "",
          comment: found.comment || "",
          status: found.status || "pending"
        });
      }
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [id]);

  const handleChange = (e) => {
    let value = e.target.value;
    
    if (e.target.name === "phone") {
      if (!value.startsWith("+996")) {
        value = "+996";
      }
      
      const prefix = "+996";
      const afterPrefix = value.substring(4);
      const digitsOnly = afterPrefix.replace(/\D/g, "");
      
      if (digitsOnly.length <= 9) {
        value = prefix + digitsOnly;
      } else {
        value = prefix + digitsOnly.substring(0, 9);
      }
      
      if (value.length < 4) {
        value = "+996";
      }
    }
    
    setFormData({
      ...formData,
      [e.target.name]: value
    });
    
    if (e.target.name === "phone") {
      const error = validatePhone(value);
      setPhoneError(error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const phoneValidationError = validatePhone(formData.phone);
    if (phoneValidationError) {
      setPhoneError(phoneValidationError);
      alert(phoneValidationError);
      return;
    }
    
    setIsSubmitting(true);

    setTimeout(() => {
      updateOrder(Number(id), formData);
      setIsSubmitting(false);
      setIsEditing(false);
      const updated = getOrderById(id);
      setOrder(updated);
      alert("Заказ успешно обновлен!");
    }, 500);
  };

  const handleDelete = () => {
    if (window.confirm("Вы уверены, что хотите удалить этот заказ?")) {
      deleteOrder(Number(id));
      alert("Заказ удален");
      navigate("/basket");
    }
  };

  if (isLoading) {
    return (
      <div className="container text-center py-5 text-white-50">
        <div className="spinner-grow text-success mb-3" role="status" />
        <p className="mb-0">Загружаем заказ...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container text-center py-5">
        <div className="update-order-card">
          <h2 className="text-white mb-3">Заказ не найден</h2>
          <Link className="btn btn-success" to="/basket">
            Вернуться в корзину
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = order.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;

  return (
    <div className="update-order-page">
      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1 className="h2 text-success fw-bold">Заказ #{order.id}</h1>
              <div className="d-flex gap-2">
                <Link className="btn btn-outline-light" to="/orders">
                  ← К заказам
                </Link>
                {!isEditing && (
                  <button
                    className="btn btn-outline-info"
                    onClick={() => setIsEditing(true)}
                  >
                    Редактировать
                  </button>
                )}
              </div>
            </div>

            <div className="row g-4">
              <div className="col-lg-8">
                <div className="update-order-card">
                  {isEditing ? (
                    <>
                      <h3 className="h4 text-white mb-4">Редактирование заказа</h3>
                      <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                          <label className="form-label text-white">Имя</label>
                          <input
                            type="text"
                            className="form-control"
                            name="customerName"
                            value={formData.customerName}
                            onChange={handleChange}
                            placeholder="Например: Айбек Алиев"
                            required
                          />
                        </div>
                        <div className="mb-3">
                          <label className="form-label text-white">Email</label>
                          <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="example@mail.kg"
                            required
                          />
                        </div>
                        <div className="mb-3">
                          <label className="form-label text-white">{"Телефон"}</label>
                          <input
                            type="tel"
                            className={`form-control ${phoneError ? "is-invalid" : ""}`}
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+996 XXX XX-XX-XX (введите 9 цифр)"
                            required
                          />
                          {phoneError && (
                            <div className="invalid-feedback d-block text-danger">
                              {phoneError}
                            </div>
                          )}
                        </div>
                        <div className="mb-3">
                          <label className="form-label text-white">Адрес доставки</label>
                          <textarea
                            className="form-control"
                            name="address"
                            rows="3"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Например: г. Бишкек, проспект Чуй, д. 123"
                            required
                          />
                        </div>
                        <div className="mb-3">
                          <label className="form-label text-white">Комментарий</label>
                          <textarea
                            className="form-control"
                            name="comment"
                            rows="3"
                            value={formData.comment}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="mb-4">
                          <label className="form-label text-white">Статус</label>
                          <select
                            className="form-select"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                          >
                            <option value="pending">В обработке</option>
                            <option value="confirmed">Подтвержден</option>
                            <option value="shipped">Отправлен</option>
                            <option value="delivered">Доставлен</option>
                            <option value="cancelled">Отменен</option>
                          </select>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            type="submit"
                            className="btn btn-success btn-lg"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? "Сохранение..." : "Сохранить"}
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-secondary btn-lg"
                            onClick={() => {
                              setIsEditing(false);
                              setPhoneError("");
                              setFormData({
                                customerName: order.customerName || "",
                                email: order.email || "",
                                phone: order.phone || "",
                                address: order.address || "",
                                comment: order.comment || "",
                                status: order.status || "pending"
                              });
                            }}
                          >
                            Отмена
                          </button>
                        </div>
                      </form>
                    </>
                  ) : (
                    <>
                      <h3 className="h4 text-white mb-4">Информация о заказе</h3>
                      <div className="order-info">
                        <div className="info-row">
                          <span className="label">Имя:</span>
                          <span className="value">{order.customerName}</span>
                        </div>
                        <div className="info-row">
                          <span className="label">Email:</span>
                          <span className="value">{order.email}</span>
                        </div>
                        <div className="info-row">
                          <span className="label">{"Телефон"}:</span>
                          <span className="value">{order.phone}</span>
                        </div>
                        <div className="info-row">
                          <span className="label">Адрес:</span>
                          <span className="value">{order.address}</span>
                        </div>
                        {order.comment && (
                          <div className="info-row">
                            <span className="label">Комментарий:</span>
                            <span className="value">{order.comment}</span>
                          </div>
                        )}
                        <div className="info-row">
                          <span className="label">Статус:</span>
                          <span className={`badge status-badge status-${order.status}`}>
                            {order.status === "pending" && "В обработке"}
                            {order.status === "confirmed" && "Подтвержден"}
                            {order.status === "shipped" && "Отправлен"}
                            {order.status === "delivered" && "Доставлен"}
                            {order.status === "cancelled" && "Отменен"}
                          </span>
                        </div>
                        <div className="info-row">
                          <span className="label">Создан:</span>
                          <span className="value text-white-50">
                            {new Date(order.createdAt).toLocaleString('ru-RU')}
                          </span>
                        </div>
                        {order.updatedAt && (
                          <div className="info-row">
                            <span className="label">Обновлен:</span>
                            <span className="value text-white-50">
                              {new Date(order.updatedAt).toLocaleString('ru-RU')}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="mt-4">
                        <button
                          className="btn btn-outline-danger"
                          onClick={handleDelete}
                        >
                          Удалить заказ
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="col-lg-4">
                <div className="order-items-card">
                  <h3 className="h5 text-white mb-4">Товары в заказе</h3>
                  <div className="order-items-list">
                    {order.items?.map((item) => (
                      <div key={item.id} className="order-item-summary">
                        <div className="d-flex justify-content-between mb-1">
                          <span className="text-white">{item.name || item.title}</span>
                          <span className="text-white-50">x{item.quantity}</span>
                        </div>
                        <div className="text-end text-white-50 small">
                          {(item.price * item.quantity).toFixed(2)} сом
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="order-total mt-4 pt-4 border-top border-success-subtle">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="text-white fw-bold">Итого:</span>
                      <span className="text-success h4 mb-0">{totalPrice.toFixed(2)} сом</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

