import { useState } from 'react'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import './App.css'
import SignUpPage from './pages/sign up/SignUp.jsx'
import SignInPage from './pages/sing in/SingIn.jsx'
import Navbar from './components/Navbar.jsx'
import HomePage from './home/HomePage.jsx'
import {VlogsPage} from "./pages/VlogsPage.jsx"
import ProfilePage from "./pages/profile/ProfilePage.jsx";

function App() {

    const[page,setPage]=useState("home");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    let currentPage;
    switch (page) {
    case "signup":
      currentPage = <SignUpPage setPage={setPage} setIsLoggedIn={setIsLoggedIn} />;
      break;
    case "home":
      currentPage = <HomePage setPage={setPage} />
      break;
    case "profile":
      currentPage = <ProfilePage setPage={setPage} />;
      break;
    case "vlogs":
      currentPage = <VlogsPage isLoggedIn={isLoggedIn}/>
      break;
    case "signin":
    default:
      currentPage = <SignInPage setPage={setPage} setIsLoggedIn={setIsLoggedIn}/>;
      break;
  }

  return (
    <div>
      <Navbar
        page={page}
        setPage={setPage}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />
      {currentPage}
    </div>
  );

}
export default App