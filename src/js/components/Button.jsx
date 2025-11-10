import React from "react";

const Button = (props) => {

    return (

        <div className="button-container">
            <button type="button" onClick={props.startCounter}>Cycle</button>
            <button type="button" onClick={props.stopCounter}>Stop</button>
            <button type="button" onClick={props.start}>Show purple light</button>
            <button type="button" onClick={props.hide}>Hide purple light</button>
        </div>

    )
}
export default Button;