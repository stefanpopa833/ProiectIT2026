import "./SingIn.css"
import InputObraznic from "../sign up/input/input.jsx";
import lockImage from "../../assets/lock.png";
import mailImage from "../../assets/mail.png";

export default function SignInPage()
{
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
                    <span className="signup-link">
                        press here to sign up
                    </span>
                </p>

                <button type="submit" className="signin-btn">
                    Sign In
                </button>
            </div>
        </div>
    )
}

