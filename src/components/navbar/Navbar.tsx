import "./navbar.scss";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <img src="logo.svg" alt="" />
        <span>MINDCARE</span>
      </div>

      <div className="icons">
        <div className="nav-links">
          <a href="#" className="active">Home</a>
          <a href="#">Trends</a>
          <a href="#">Resources</a>
          <a href="#">Counsellors</a>
        </div>

        <div className="user">
          <img src="https://images.pexels.com/photos/8405873/pexels-photo-8405873.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="" />
          <span>Jane</span>
        </div>

        <img src="/settings.svg" alt="" className="icon"/>
      </div>
    </div>
  )
}

export default Navbar
