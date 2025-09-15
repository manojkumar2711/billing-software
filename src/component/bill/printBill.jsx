import React from "react";

const PrintBill = () => {
    return (
        <>
            <div style={{ position: 'sticky', bottom: '-16px', }}>
                {/* <div className="bg-white p-2  mb-2 " style={{ position: 'sticky', bottom: '-16px', }}>
                    <div className="w-100">

                        <h4 className="text-end pt-1">Total : {cart.reduce((total, item) => total + (item.price * item.quantity), 0)} INR</h4>
                        <p className="text-end mb-0">GST : 18% </p>
                        <p className="text-end mb-0">Total (with 18% tax) : ₹{(cart.reduce((total, item) => total + (item.quantity * item.price) + 18 / 100, 0) * 1.18).toFixed(0)}</p>
                        <div className="text-end">


                            <div class="form-check form-check-inline">
                                <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1" />
                                <label class="form-check-label" for="inlineRadio1">G pay</label>
                            </div> 
                            <div class="form-check form-check-inline">
                                <input class="form-check-input" type="radio" name="  s" id="inlineRadio2" value="option2" />
                                <label class="form-check-label" for="inlineRadio2">Cash</label>
                            </div>
                            <div class="form-check form-check-inline">
                                <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio3" value="option3" />
                                <label class="form-check-label" for="inlineRadio3">Card</label>
                            </div>
                        </div>
                        <div className=" d-flex mt-2 mb-2 align-items-end text-end justify-content-end">

                            <button className="btn  clear-cart" onClick={clearCart} >Clear Bill</button>
                            <button className="btn add-cart ms-3" onClick={bill}>Print Bill</button>
                        </div>
                    </div>

                </div> */}
            </div>                                                             

        </>
    );

}

