import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <header>
        <h1 className="main-title">ఆంధ్ర దేవాలయాలు (Andhra Devalayalu)</h1>
      </header>

      <div className="temple-grid">
        <div className="temple-card">
          <img src="https://sribalajitravel.com/images/sribalaji.jpg" alt="Sri Venkateswara Swamy Temple" />
          <Link to="/tirumala">
            <button className="temple-btn">Sri Venkateswara Swamy Temple, Tirumala Tirupati Devasthanam</button>
          </Link>
        </div>

        <div className="temple-card">
          <img src="https://i.pinimg.com/1200x/71/76/7f/71767f386ccf9a31632234063abdaefa.jpg" alt="Kanaka Durga Temple" />
          <Link to="/kanakadurga">
            <button className="temple-btn">Kanaka Durga Temple, Vijayawada</button>
          </Link>
        </div>

        <div className="temple-card">
          <img src="https://annavaramdevasthanam.com/static/media/annavaram.0f239b41.png" alt="Sri Veera Venkata Sathyanarayana Swamy" />
          <Link to="/annavaram">
            <button className="temple-btn">Sri Veera Venkata Sathyanarayana Swamy, Annavaram</button>
          </Link>
        </div>

        <div className="temple-card">
          <img src="https://wallpapercave.com/wp/wp5876199.jpg" alt="Lakshmi Narasimha Temple" />
          <Link to="/mangalagiri">
            <button className="temple-btn">Lakshmi Narasimha Temple, Mangalagiri</button>
          </Link>
        </div>

        <div className="temple-card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH72Unu3gPeJqWmJBY6gZUuCze8tLEWWo65g&s" alt="Kanipakam Vinayaka Temple" />
          <Link to="/kanipakam">
            <button className="temple-btn">Kanipakam Vinayaka Temple, Chittoor</button>
          </Link>
        </div>

        <div className="temple-card">
          <img src="https://tse2.mm.bing.net/th/id/OIP.0Sp0y4D7jhssqI69NTBUKwHaG8?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Mallikarjuna Temple" />
          <Link to="/srisailam">
            <button className="temple-btn">Mallikarjuna Temple, Srisailam</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
