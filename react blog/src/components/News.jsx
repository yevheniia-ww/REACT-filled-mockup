function News() {
    const news = [
        {
            id: 1,
            title: "New music release",
            text: "Новини про нові музичні релізи артиста.",
            image: "/news1.jpg",
        },
        {
            id: 2,
            title: "Latest performance",
            text: "Останні виступи та концертні події.",
            image: "/news2.jpg",
        },
        {
            id: 3,
            title: "Upcoming projects",
            text: "Нові проєкти та майбутні релізи.",
            image: "/news3.jpg",
        },
    ];

    return (
        <aside className="news-section" id="news">
            <h2 className="section-title">
                LATEST NEWS
            </h2>

            <div className="title-line"></div>

            <div className="news-list">
                {news.map((item) => (
                    <article
                        className="news-card"
                        key={item.id}
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="news-image"
                        />

                        <div>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    </article>
                ))}
            </div>

            <div className="xo-banner">
                XO
            </div>
        </aside>
    );
}

export default News;