import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign up/SignUp.jsx'
import SignInPage from './pages/sing in/SingIn.jsx'


function App() {

    const[page,setPage]=useState("signup");

  return (
    <div style={{display: "flex",gap: "10px ",justifyContent: "center",padding: "12px"}}>
      <button type='button' onClick={() => setPage("signup")}>
        Sign Up
        </button>
      <button type='button' onClick={() => setPage("signin")}>
        Sign In
      </button>

      {page === "signup" && <SignUpPage />}
      {page === "signin" && <SignInPage />}

    </div>

  );
}

export default App
