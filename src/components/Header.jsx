function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">M</div>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "🌞" : "🌙"}
        </button>

        <nav className="nav">
          <a className="active">Menu</a>
          <a>Restaurants</a>
          <a>McDelivery</a>
          <a>News</a>
          <a>Birthday Party</a>
          <a>Careers</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
