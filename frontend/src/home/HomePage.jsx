import "./HomePage.css"
export default function Home()
{
    if(!isloggedIn)
    {
        return(
            <div className="home-guest">
                <div className="top-wrapper">
                    <div className="logo-big">IT Vlogs</div>
                </div>

                <div className="blue-banner">
                    <P>Bine ai venit pe platforma de vloguri a departamentului IT</P>
                </div>

                <div className="buttom-wrapper">
                    <button type="button" onClick={() => setPage("signup")}>
                        Register
                    </button>
                </div>
            </div>
            );
    }
    return(
        <div className="home-container">
            <h2>Pagina principala (logat)</h2>
        </div>
    );
}