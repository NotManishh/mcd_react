import { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import News from "./News";
import Delivery from "./Delivery";
import Subscribe from "./Subscribe";

import burger1 from "../assets/burger1.png";
import burger2 from "../assets/burger2.png";
import happy1 from "../assets/happymeal1.png";
import happy2 from "../assets/happymeal2.png";
import happy3 from "../assets/happymeal3.png";
import city from "../assets/city.png";
import delivery from "../assets/homedelivery.png";
import news from "../assets/news.png";

function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubscribe = () => {
    if (email.trim() === "") {
      setError("Email cannot be empty");
    } else if (!email.includes("@")) {
      setError("Invalid email format");
    } else {
      setError("Subscribed successfully!");
      setEmail("");
    }
  };

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      
      {/* HEADER */}
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* HERO */}
      <Hero burger1={burger1} burger2={burger2} />

      {/* HAPPY MEAL */}
      <section className="hmr">
        <div className="hmr-left">
          <div className="hmr-badge">Happy Meal Readers</div>
          <h2>Spark kids’ curiosity<br />with Happy Meal Readers</h2>
          <p>Encouraging reading as a fun family activity.</p>
        </div>

        <div className="hmr-right">
          <img src={happy1} className="book-card" />
          <img src={happy2} className="book-card" />
          <img src={happy3} className="book-card" />
        </div>
      </section>

      {/* CITY */}
      <section className="city">
        <div className="city-left">
          <h2>Select City</h2>
          <div className="select">Select a City</div>
          <div className="tooltip">
            Please select a city to find the nearest McDonald's store
          </div>
        </div>

        <div className="city-right">
          <img src={city} className="city-image" />
        </div>
      </section>

      {/* DELIVERY */}
      <Delivery
        deliveryImage={delivery}
        setShowModal={setShowModal}
      />

      {/* MODAL */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <p>Redirecting to McDelivery</p>
            <button onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* NEWS */}
      <News
        newsImage={news}
        showMore={showMore}
        setShowMore={setShowMore}
      />

      {/* SUBSCRIBE */}
      <Subscribe
        email={email}
        setEmail={setEmail}
        error={error}
        handleSubscribe={handleSubscribe}
      />

      {/* FOOTER */}
      <footer className="footer">
        <p>Educational static UI clone with React interactivity</p>
      </footer>
    </div>
  );
}

export default Home;
