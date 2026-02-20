import { useState } from "react";

function Subscribe() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (email.trim() === "") {
      setMessage("Email cannot be empty");
    } else if (!email.includes("@")) {
      setMessage("Invalid email format");
    } else {
      setMessage("Subscribed successfully!");
      setEmail("");
    }
  };

  return (
    <section className="subscribe">
      <div className="subscribe-wrapper">
        <input
          type="text"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleSubmit}>SUBSCRIBE</button>
      </div>

      <p>{message}</p>
    </section>
  );
}

export default Subscribe;
