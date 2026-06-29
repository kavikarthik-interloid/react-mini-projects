import Die from "./die.jsx";
import { useState } from "react"

export default function Section() {

    const [dices , setDices] = useState(generateDices()) 

    function generateDices(){
        return new Array(10).fill(0)
        .map(() => Math.ceil(Math.random() * 6))
    }
    console.log(generateDices);

    const diceElements = dices.map(num => <Die value={num}/>)
  return (
    <main>
      <div className="die-container">
         {diceElements}   
      </div>
    </main>
  );
}
