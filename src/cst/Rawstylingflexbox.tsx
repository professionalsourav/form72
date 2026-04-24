import React from "react";
import "./Rawstylingflexbox.css"
const Rawstylingflexbox:React.FC = () => {
    return (
      <div className="rsfb">
        <h1>flexbox playground</h1>

        <div className="rsfbcontainer">
          <div className="rsfbbox1">box1</div>
          <div className="rsfbbox2">box2</div>
          <div className="rsfbbox3">box3</div>
          <div className="rsfbbox4">box4</div>
          <div className="rsfbbox5">box5</div>
        </div>
      </div>
    );
}

export default Rawstylingflexbox;