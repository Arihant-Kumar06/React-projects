const Navbar = () => {
  return (
    <div>
        <nav className = "navbar">
            <h2 className = "logo">Horizon Courts</h2>
            <ul className= "nav-links">
                <li>About</li>
                <li>Services</li>
                <li>Coaches</li>
                <li>Events</li>
                <li>Contacts</li>
            </ul>
            <button className="nav-btn">Book Now<i class="ri-arrow-right-up-long-line"></i></button>
        </nav>
    </div>
  );
}

export default Navbar;