import "./About.css";

export default function About() {
    return (
        <div className="about-page py-5">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 mb-4 mb-lg-0">
                        <h1 className="display-4 fw-bold text-success mb-4">О проекте Minecraft Hub</h1>
                        <p className="lead">
                            Этот проект был создан одним человеком, вдохновленным бесконечным миром Minecraft.
                        </p>
                        <p>
                            Minecraft Hub — это не просто учебная работа, а результат искреннего старания и любви к игре.
                            Сайт функционирует как полноценный онлайн-магазин, где каждый элемент дизайна призван передать
                            ту самую атмосферу приключений и творчества.
                        </p>
                        <div className="stats-box d-flex gap-4 mt-4">
                            <div>
                                <h2 className="fw-bold mb-0">1.0</h2>
                                <p className="small opacity-75">Версия</p>
                            </div>
                            <div>
                                <h2 className="fw-bold mb-0">2025</h2>
                                <p className="small opacity-75">Год создания</p>
                            </div>
                            <div>
                                <h2 className="fw-bold mb-0">0%</h2>
                                <p className="small opacity-75">Service 24/7</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about-image-stack">
                            <img
                                src="/imagn/mine willpeper.avif"
                                alt="Minecraft World"
                                className="img-fluid rounded shadow-lg border-minecraft"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
