import { useState } from "react";
import "./Contacts.css";

export default function Contacts() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Спасибо, ${formData.name}! Ваше сообщение отправлено (имитация).`);
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <div className="contacts-page py-5">
            <div className="container">
                <h1 className="display-4 fw-bold text-success text-center mb-5">Контакты</h1>

                <div className="row g-5">
                    <div className="col-md-5">
                        <div className="contact-info-card p-4 h-100">
                            <h3 className="mb-4">Свяжитесь с нами</h3>
                            <ul className="list-unstyled d-flex flex-column gap-3">
                                <li className="d-flex align-items-center gap-3">
                                    <span className="fs-4">📍</span>
                                    <div>
                                        <h6 className="mb-0">Адрес</h6>
                                        <p className="mb-0 opacity-75">Квадрат 64, Биом Леса, Редстоун Сити</p>
                                    </div>
                                </li>
                                <li className="d-flex align-items-center gap-3">
                                    <span className="fs-4">📧</span>
                                    <div>
                                        <h6 className="mb-0">Email</h6>
                                        <p className="mb-0 opacity-75">support@minehub.test</p>
                                    </div>
                                </li>
                                <li className="d-flex align-items-center gap-3">
                                    <span className="fs-4">📱</span>
                                    <div>
                                        <h6 className="mb-0">Телефон</h6>
                                        <p className="mb-0 opacity-75">+996 (555) 123-456</p>
                                    </div>
                                </li>
                            </ul>
                            <div className="mt-5">
                                <h5 className="mb-3">Мы в соцсетях</h5>
                                <div className="d-flex gap-3 fs-3">
                                    <span>🎮</span>
                                    <span>🐦</span>
                                    <span>📸</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-7">
                        <div className="contact-form-card p-4">
                            <h3 className="mb-4">Оставьте сообщение</h3>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Ваше имя</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Сообщение</label>
                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn btn-success w-100 py-3 fw-bold">
                                    Отправить крафтовое письмо
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
