import "./SignUp.css"
import InputObraznic from "./input/input.jsx"
import nameImage from "../../assets/fullnameicon.png"
import phoneImage from "../../assets/phone.png"
import lockImage from "../../assets/lock.png"
import mailImage from "../../assets/mail.png"
import { useState } from "react"

export default function SingUpPage({ setPage, setIsLoggedIn })
{
    const [remembername , setRememberName]= useState()
    const [rememberphone , setRememberPhone]= useState()


    const server = 'http://localhost:6969'

    async function handlesignUp(nume,parola) {
        const requestBody ={
             name: nume,
            parola: parola
        }
        const croi = await fetch(server + '/user-post' , {
            method: 'POST',
            headers:{'content-type': 'applicatio/json'},
            body: JSON.stringify(requestBody)
        })
        console.log(croi);
    }

    function handleSignUp()
    {
        setIsLoggedIn(true);
        setPage("vlogs");
    }

    return(
    <div class="signup-container">  
        <div class="title-wrapper">
            <p>Pregatit sa devii influencer IT?</p>
        </div>

        <div class="inputs-wrapper">
            <InputObraznic text={'full name'} image={nameImage}/>
            <InputObraznic text={'phone number'} image={phoneImage}/>
            <InputObraznic text={'E-mail'} image={mailImage}/>
            <InputObraznic text={'password'} image={lockImage}/>
            <InputObraznic text={'confirm password'} image={lockImage}/>
        </div>

        <div class="button-wrapper">
            <button 
            type="button"
            onClick={handleSignUp}>
                Sing Up
                </button> 

        </div>

    </div>
    )
}