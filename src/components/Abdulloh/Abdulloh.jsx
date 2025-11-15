    import React from "react";
    import "./Abdulloh.css";
    import logo from "/public/Vector.png";
    import video from "/public/You Tube.png";
    function Abdulloh() {
    return (
        <header>
        <div className="container">
            <div className="header">
            <div className="left">
                <img src={logo} alt="" />
                <ol>
                <li>Services</li>
                <li>Portfolio</li>
                <li>Team</li>
                </ol>
            </div>
            <div className="rghit">
                <button>(239) 555-0108</button>
            </div>
            </div>
            <div className="main">
            <div className="left">
                <h1>Take your business to the next level take out</h1>
                <button>Learn more</button>
            </div>
            <div className="rghit">
                <img src={video} alt="" />
            </div>
            </div>
            <div className="footer">
            <h2>How can we help you?</h2>
          <div className="services-grid">
              <div className="box">
                <h4>Web Designer</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim Ut enim ad minim veniam, quis
                </p>
                <button>View more</button>
            </div>
            <div className="box">
                <h4>SMM</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim Ut enim ad minim veniam, quis
                </p>
                <button>View more</button>
            </div>
            <div className="box">
                <h4>Branding</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim Ut enim ad minim veniam, quis
                </p>
                <button>View more</button>
            </div>
            <div className="box">
                <h4>Developer</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim Ut enim ad minim veniam, quis
                </p>
                <button>View more</button>
            </div>
            <div className="box">
                <h4>Graphic design</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim Ut enim ad minim veniam, quis
                </p>
                <button>View more</button>
            </div>  
          </div>
            </div>
        </div>
        </header>
    );
    }

    export default Abdulloh;
