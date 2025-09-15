import React from "react";

const Service = ({ name }) => {
    return (
        <>
            {name.map((n, index) => (
                <p key={index}> {n}</p > 
            ))}
<h1>{name[0]}</h1>
        </>
    );

}
export default Service;