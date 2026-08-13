import "./App.css";

import Header from "./components/Header";
import Banner from "./components/Banner";
import Albums from "./components/Albums";
import News from "./components/News";

function App() {
    return (
        <div className="container">
            <Header />

            <Banner />

            <main className="content">
                <Albums />
                <News />
            </main>
        </div>
    );
}

export default App;