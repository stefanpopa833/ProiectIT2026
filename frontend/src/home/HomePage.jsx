import "./HomePage.css"
import testos from "../assets/testos.png"
import telefon from "../assets/telefon.png"
import logo from "../assets/logo (1).svg"
import iconite from "../assets/iconite.png"

export default function Home()
{
    return(
        <div className="pagina">
        <section className="rand-imagini">
            <img src={testos} alt="Testoasa" />
            <img src={logo} alt="IT Vlogs" />
            <img src={telefon} alt="Trepied" />
        </section>

        <div className="banda-mesaj">
            Bine ai venit la platforma de vloguri a departamentului de IT!
        </div>

        <section className="rand-imagini">
            <img src={telefon} alt="Trepied" />
            <img src={testos} alt="Testoasa" />
        </section>

        <footer className="subsol">
            <img src={iconite} alt="Iconite" />
        </footer>
        </div>
    );
}