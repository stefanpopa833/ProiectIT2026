import "./SignUp.css"
import InputObraznic from "./input/input.jsx"
import nameImage from "../../assets/fullnameicon.png"
import phoneImage from "../../assets/phone.png"

export default function SingUpPage()
{
    return(
    <div class="signup-container">  
        <div class="title-wrapper">
            <p>Pregatit sa devii influencer IT?</p>
        </div>

        <div class="inputs-wrapper">
            <InputObraznic text={'full name'} image={nameImage}/>
            <InputObraznic text={'phone number'} image={phoneImage}/>
        </div>

        <div class="button-wrapper">
            <button>
                Sing Up
                </button> 

        </div>

    </div>
    )
}