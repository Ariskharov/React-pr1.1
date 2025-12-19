import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./CreateOrder.css";
import { getBasketItems, createOrder } from "../services/basketApi";

export default function CreateOrder() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "+996",
    address: "",
    comment: ""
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
    const basketItems = getBasketItems();
    if (basketItems.length === 0) {
      navigate("/basket");
      return;
    }
    setItems(basketItems);
  }, [navigate]);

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
    
    if (!formData.customerName || !formData.email || !formData.address) {
      alert("Пожалуйста, заполните все обязательные поля");
      return;
    }

    const phoneValidationError = validatePhone(formData.phone);
    if (phoneValidationError) {
      setPhoneError(phoneValidationError);
      alert(phoneValidationError);
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      const order = createOrder(formData);
      setIsSubmitting(false);
      alert(`Заказ #${order.id} успешно создан!`);
      navigate(`/orders`);
    }, 500);
  };

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="create-order-page">
      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1 className="h2 text-success fw-bold">Оформление заказа</h1>
              <Link className="btn btn-outline-light" to="/basket">
                ← Вернуться в корзину
              </Link>
            </div>

            <div className="row g-4">
              <div className="col-lg-8">
                <div className="order-form-card">
                  <h3 className="h4 text-white mb-4">Данные получателя</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label text-white">Имя *</label>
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
                      <label className="form-label text-white">Email *</label>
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
                      <label className="form-label text-white">{"Телефон"} *</label>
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
                      <label className="form-label text-white">Адрес доставки *</label>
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
                    <div className="mb-4">
                      <label className="form-label text-white">Комментарий</label>
                      <textarea
                        className="form-control"
                        name="comment"
                        rows="3"
                        value={formData.comment}
                        onChange={handleChange}
                        placeholder="Дополнительная информация"
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-success btn-lg w-100"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Оформление..." : "Оформить заказ"}
                    </button>
                  </form>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="order-summary-card">
                  <h3 className="h5 text-white mb-4">Ваш заказ</h3>
                  <div className="order-items-list">
                    {items.map((item) => (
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

