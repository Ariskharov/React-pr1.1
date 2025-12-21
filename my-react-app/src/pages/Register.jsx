import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function Register() {
    const { register } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '+996',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [phoneError, setPhoneError] = useState('');

    const validatePhone = (phone) => {
        const phoneRegex = /^\+996\d{9}$/;
        const cleanedPhone = phone.replace(/\s|-/g, "");

        if (!phoneRegex.test(cleanedPhone)) {
            return "Номер должен быть в формате +996 XXX XX-XX-XX";
        }

        return "";
    };

    const handleChange = (e) => {
        let { name, value } = e.target;

        if (name === "phone") {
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

            const error = validatePhone(value);
            setPhoneError(error);
        }

        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Basic Validation
        if (!formData.name || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
            setError('Пожалуйста, заполните все поля');
            return;
        }

        const phoneValidationError = validatePhone(formData.phone);
        if (phoneValidationError) {
            setPhoneError(phoneValidationError);
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Пароли не совпадают');
            return;
        }

        if (formData.password.length < 6) {
            setError('Пароль должен быть не менее 6 символов');
            return;
        }

        register(formData);
    };

    return (
        <div className="auth-page py-5">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-6">
                        <div className="card auth-card shadow-lg">
                            <div className="card-body p-4 p-md-5">
                                <h2 className="text-center mb-4">Регистрация</h2>

                                {error && <div className="alert alert-danger">{error}</div>}

                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label htmlFor="name" className="form-label">Имя</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Введите ваше имя"
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">Email</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="example@mail.com"
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="phone" className="form-label">Телефон</label>
                                        <input
                                            type="tel"
                                            className={`form-control ${phoneError ? "is-invalid" : ""}`}
                                            id="phone"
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
                                        <label htmlFor="password" className="form-label">Пароль</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="confirmPassword" className="form-label">Подтвердите пароль</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-success w-100 py-3 fw-bold">
                                        Зарегистрироваться
                                    </button>
                                </form>

                                <div className="text-center mt-4">
                                    <p className="mb-0">Уже есть аккаунт? <Link to="/login">Войти</Link></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
