import "./Navbar.css"
export default function Navbar( {setPage} )
{
    return(
        <nav className="navbar">
            <div className="navbar-logo" onClick={() => setPage("home")}>
                It vlogs
            </div>

           <div className="links">
                <span onClick={() => setPage("home")}>Home</span>
                <span onClick={() => setPage("signin")}>SingIn</span>
                <span onClick={() => setPage("signup")}>SingUp</span>
           </div>
        </nav>
    )
}