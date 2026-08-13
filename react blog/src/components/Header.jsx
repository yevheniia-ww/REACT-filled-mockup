function Header() {
    return (
        <header className="header">
            <div className="logo">
                XO
            </div>

            <h1 className="blog-name">
                The Weeknd Blog
            </h1>

            <nav className="menu">
                <a href="#home">Home</a>
                <a href="#albums">Albums</a>
                <a href="#news">News</a>
            </nav>
        </header>
    );
}

export default Header;