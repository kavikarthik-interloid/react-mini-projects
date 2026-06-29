import "./header.css";
import trollface from "/troll-face.png";

export default function Header(){
    return(
        <header>
            <img src={trollface} alt="trollface"/>
            <h4> Meme Generator </h4>
        </header>
    )
}

