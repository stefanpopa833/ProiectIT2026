import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign up/SignUp.jsx'
import SignInPage from './pages/sing in/SingIn.jsx'
import Navbar from './components/Navbar.jsx'
import HomePage from './home/HomePage.jsx'
import {VlogsPage} from "./pages/VlogsPage.jsx"

function App() {

    const[page,setPage]=useState("vlogs");
    const [isLoggedIn, setIsLoggedIn] = useState(true);

    let currentPage;
    switch (page) {
    case "signup":
      currentPage = <SignUpPage />;
      break;
    case "home":
      currentPage = <HomePage setPage={setPage} />
      break;
    case "vlogs":
      currentPage = <VlogsPage isLoggedIn={true}/>
      break;
    case "signin":
    default:
      currentPage = <SignInPage />;
      break;
  }

  return (
    <div>
      <Navbar
        setPage={setPage}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />
      {currentPage}
    </div>
  );

}

export default App
