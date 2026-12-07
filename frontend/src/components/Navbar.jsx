import "./Navbar.css";

export default function Navbar({ setPage, isLoggedIn, setIsLoggedIn }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => setPage("home")}>
        It vlogs
      </div>

      <div className="links">
        {isLoggedIn ? (
          <>
            <span onClick={() => setPage("profile")}>Profil</span>
            <span onClick={() => setPage("vlogs")}>Search</span>
            <span
              onClick={() => {
                setIsLoggedIn(false);
                setPage("home");
              }}
            >
              Logout
            </span>
          </>
        ) : (
          <>
            <span onClick={() => setPage("home")}>Home</span>
            <span onClick={() => setPage("signin")}>SingIn</span>
            <span onClick={() => setPage("signup")}>SingUp</span>
          </>
        )}
      </div>
    </nav>
  );
}