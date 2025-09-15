import React, { useEffect, useState } from "react";
import BillSearchBox from "./biil-search-box";

const BillList = () => {
    const [billPhoneNumber, setBillPhoneNumber] = useState();
    const [finalList , setFinallist] = useState([]);
    const [ billList , setbillList ] = useState ([]);

    useEffect (()=>{
        
        const info = localStorage.getItem('BillDataBase');
        setbillList(JSON.parse(info)) ;
      
    },[] );



    const searchBill = () => {
        const list = billList.filter((fill) => fill.phone ===  billPhoneNumber );
     setFinallist(list);
      console.log(list);
   
    };

    return (<>


        <div className="p-3">
            <h2>Bill list </h2>
            <div className="continer">
                <div className="row">
                    <div className="col-lg-4">
                        <div className="bill-box">
                            <p>Enter Phone Number</p>
                            <input onChange={(e) => { setBillPhoneNumber(e.target.value) }} type="number"></input>
                            <button className="btn  add-cart  ms-3" onClick={searchBill}>search</button>

                        </div>
                    </div>
                    <div className="col-lg-5">
                        <BillSearchBox finalList={finalList}  phoneNumber={billPhoneNumber} />
                    </div>


                </div>

            </div>
        </div>

    </>);
};

export default BillList;