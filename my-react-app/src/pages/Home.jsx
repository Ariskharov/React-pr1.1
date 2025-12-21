import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
    return (
        <div className="home-page">
            <section className="hero-banner">
                <div className="container text-center py-5">
                    <h1 className="display-4 fw-bold minecraft-title mb-4">Добро пожаловать в Minecraft Hub!</h1>
                    <p className="lead mb-5">
                        Твоя любимая игра теперь в реальном мире. Исследуй наш каталог эксклюзивного мерча,
                        редких наборов LEGO, мягких игрушек и коллекционных книг. Начни своё новое приключение прямо здесь!
                    </p>
                    <div className="d-flex justify-content-center gap-3">
                        <Link to="/shop" className="btn btn-success btn-lg px-5 py-3 fw-bold">
                            В каталог
                        </Link>
                        <Link to="/about" className="btn btn-outline-light btn-lg px-5 py-3 fw-bold">
                            Узнать больше
                        </Link>
                    </div>
                </div>
            </section>

            <section className="features-section py-5">
                <div className="container">
                    <div className="row g-4 text-center">
                        <div className="col-md-4">
                            <div className="feature-card p-4">
                                <div className="feature-icon mb-3">📦</div>
                                <h3>Быстрая доставка</h3>
                                <p>Доставляем ваши заказы быстрее, чем летит Элитры!</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="feature-card p-4">
                                <div className="feature-icon mb-3">💎</div>
                                <h3>Редкие товары</h3>
                                <p>Только оригинальный и редкий мерч для настоящих ценителей.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="feature-card p-4">
                                <div className="feature-icon mb-3">🛠️</div>
                                <h3>Крафтовое качество</h3>
                                <p>Каждый товар проходит проверку качества нашими мастерами.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
