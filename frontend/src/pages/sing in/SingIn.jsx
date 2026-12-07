import "./SingIn.css"
import InputObraznic from "../sign up/input/input.jsx";
import lockImage from "../../assets/lock.png";
import mailImage from "../../assets/mail.png";

export default function SignInPage({ setPage, setIsLoggedIn })
{
    function handleSignIn()
    {
        setIsLoggedIn(true);
        setPage("vlogs");
    }
    return(
        <div className="signin-container">
            <div className="title-wrapper">
                <p>Bine ati venit</p>
                <p>Influencer IT</p>
            </div>

            <div className="inputs-wrapper">
                <InputObraznic text={"Email"} image={mailImage}/>
                <InputObraznic text={"password"} image={lockImage}/>
            </div>

            <div className="botton-wrapper">
                 <div className="forgot-password">
                    <a href="#">Forgot password</a>
                </div>

                <p className="no-account-text">
                    No account?{" "}
                    <span 
                    className="signup-link" 
                    onClick={() => setPage("signup")}
                    >
                        press here to sign up
                    </span>
                </p>

                <button 
                type="button" 
                className="signin-btn"
                onClick={handleSignIn}
                >
                    Sign In
                </button>
            </div>
        </div>
    )
}

