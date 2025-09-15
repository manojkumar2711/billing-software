import React, { useState } from "react";


const About = () => {
   const [count, setCount] = useState(0);

   return (
      <>
         <h1>about us </h1>
         <div  className="d-flex ">
            <button className="btn add-cart" onClick={() => { setCount(count - 1) }} > - </button>
            <h4 className="ps-3 pe-3">{count}</h4>
            <button className="btn add-cart" onClick={() => { setCount(count + 1) }} > + </button>

         </div>
      </>
   );
}
export default About;