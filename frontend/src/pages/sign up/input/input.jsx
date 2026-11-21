import "./input.css"

export default function InputObraznic(props)
{

    const {text,image} = props

    return(
        <div class="input-wrapper">
            <img src={image} /> 
             <input type="text" placeholder={text}></input>
        </div>
    )
}