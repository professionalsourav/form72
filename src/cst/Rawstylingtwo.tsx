import React from "react";
import "./Rawstylingtwo.css";

const Rawstylingtwo: React.FC = () => {
  return (
    <div className="rstcontainer">
       <div className="rstconspac"></div>
        <div className="rstnav">
          <div className="rstnavhea">amazon.in</div>
          <div className="rstac">Account</div>
          <div className="rstmc">my cart</div>
          <div className="rstcu">contect Us</div>
          <div className="rstinbu">
            <input type="text" placeholder="search Amazon.in" />
            <button className="rstbtn">search</button>
          </div>
        </div>

        <div className="rstbox">
          <div className="rstgreen"></div>
          <div className="rstred"></div>
          <div className="rstblue"></div>
        </div>
        <div className="rstdiv">div1</div>
        <br />
        <div className="rstdiv">div2</div>
        <br />
        <div className="rstdiv">div3</div>

        <div className="rstdivpr"></div>
     
    </div>
  );
};

export default Rawstylingtwo;
