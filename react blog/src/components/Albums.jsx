function Albums() {
    const albums = [
        {
            id: 1,
            title: "After Hours",
            description:
                "Один із найвідоміших альбомів The Weeknd.",
            image: "/after-hours.png",
        },
        {
            id: 2,
            title: "Dawn FM",
            description:
                "Концептуальний альбом у стилі радіоефіру.",
            image: "/dawn-fm.png",
        },
        {
            id: 3,
            title: "Starboy",
            description:
                "Альбом, що поєднав pop, R&B та електронне звучання.",
            image: "/starboy.png",
        },
        {
            id: 4,
            title: "Hurry Up Tomorrow",
            description:
                "Новий етап у творчості артиста.",
            image: "/hurry-up-tomorrow.png",
        },
    ];

    return (
        <section className="albums-section" id="albums">
            <h2 className="section-title">
                ALBUMS
            </h2>

            <div className="title-line"></div>

            <div className="albums-list">
                {albums.map((album) => (
                    <article
                        className="album-card"
                        key={album.id}
                    >
                        <img
                            src={album.image}
                            alt={album.title}
                            className="album-image"
                        />

                        <div className="album-info">
                            <h3>{album.title}</h3>

                            <div className="album-line"></div>

                            <p>
                                {album.description}
                            </p>
                        </div>

                        <button className="read-more">
                            READ MORE
                        </button>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Albums;