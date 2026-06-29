import "./header.css"
import reactLogo from "./assets/react.svg"

export default function Header(){
   
    return(
            <header>
                <div className="header-image">
                <img src={reactLogo} className="header-logo" alt="image"/>
                <span> ReactFacts</span>
                </div>
                    {/* <ul >
                        <li>Pricing</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul> */}
            </header>
    )
}