import globe from "./assets/globe.png";
import "./header.css";

const header = () => {
  return (
    <header>
      <img src={globe} alt="globe" />
      <h2> My Travel Journey </h2>
    </header>
  )
}

export default header;
