import "./PeakyHero.css";
import bg from "../../assets/bg.png";
import man from "../../assets/man.png";
import smoke from "../../assets/smoke.png";
import play from "../../assets/play.svg";

export default function App() {
  return (
    <div className="page">
      <div className="banner" style={{ backgroundImage: `url(${bg})` }}>
        {/* рамка */}
        <div className="frame" />

        {/* левый текст */}
        <div className="left-text">
          PEAKY BLINDERS IS A BRITISH CRIME DRAMA ABOUT THE SHELBY FAMILY IN
          POST-WORLD WAR I BIRMINGHAM, AS THEY BUILD THEIR POWER THROUGH
          CRIMINAL ACTIVITIES.
        </div>

        {/* подписи возле человека */}
        <div className="side-label left">SHELBY</div>
        <div className="side-label right">DISTILLERY</div>

        {/* кнопка */}
        <button className="trailer">
         <img src={play} alt="" />
          WATCH TRAILER
        </button>

        {/* центр */}
        <div className="center">
          <img className="man" src={man} alt="" />
          <img className="smoke" src={smoke} alt="" />

          <div className="title">
            <span>BIRMINGHAM 1919</span>
            <h1>PEAKY BLINDERS</h1>
          </div>
        </div>
      </div>
    </div>
  );
}
