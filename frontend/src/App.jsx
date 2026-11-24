import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign up/SignUp.jsx'
import SignInPage from './pages/sing in/SingIn.jsx'
import Navbar from './components/Navbar.jsx'
import HomePage from './home/HomePage.jsx'

function App() {

    const[page,setPage]=useState("home");
    const[isloggedIn,setIsLoggedIn]=useState(false);

    let currentPage;
    switch (page) {
    case "signup":
      currentPage = <SignUpPage />;
      break;
    case "home":
      currentPage = <h1 style={{ textAlign: "center", marginTop: "40px" }}>Pagina Principală IT Vlogs</h1>;
      break;
    case "signin":
    default:
      currentPage = <SignInPage />;
      break;
  }

  return (
    <div>
      <Navbar setPage={setPage} />
      {currentPage}
    </div>
  );

}

export default App
