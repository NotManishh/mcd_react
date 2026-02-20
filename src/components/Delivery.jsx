function Delivery({ deliveryImage, setShowModal }) {
  return (
    <section className="delivery">
      <div className="delivery-left">
        <div className="delivery-badge">McDelivery</div>

        <h2>
          Order for<br />Home-Delivered Smiles
        </h2>

        <p>Experience delicious McDonald’s food from home.</p>

        <button onClick={() => setShowModal(true)}>
          ORDER NOW
        </button>
      </div>

      <div className="delivery-right">
        <img src={deliveryImage} className="delivery-image" />
      </div>
    </section>
  );
}

export default Delivery;
