import marker from "/src/assets/marker.png";
import "./main.css";

export default function Main(props) {

  return (
    <>
      {props.data.map((item) => (
        <section key={item.id}>
            <div className="spot-Image">
              <img src={item.img.src} alt={item.img.alt} loading="lazy" />
            </div>

            <div className="about-spot">
              <div className="location-wrapper">
                <img src={marker} alt="marker" />

                <span>{item.country}</span>

                <a href={item.googleMapsLink}>View on Google Maps</a>
              </div>

              <h3>{item.title}</h3>

              <h5>{item.dates}</h5>

              <p>{item.text}</p>
            </div>
        </section>
      ))}
    </>
  );
}
