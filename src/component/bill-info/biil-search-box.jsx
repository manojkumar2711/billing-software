import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashCan } from '@fortawesome/free-regular-svg-icons'

const BillSearchBox = ({ finalList, phoneNumber }) => {
    return (<>
        <div className="continer">
            <div className="row">
                <div className="Col-lg-12">

                    <nav
                        className=" p-2 pb-0 pe-2 pt-0"
                        style={{
                            width: '500px',
                            position: 'sticky',
                            top: '56px',
                            height: 'calc(100vh - 130px)',
                            overflowY: 'auto'
                        }}
                    >     <div className="bg-blue m-0" style={{ position: 'sticky', top: '0px' }}>
                            <h5 className="text-center " >{phoneNumber} - Bill</h5>
                        </div>

                        <div>
                            <div className="flex-grow-1 p-1" style={{ overflowY: 'auto' }}>

                                {finalList.length === 0 ? (
                                    <p className="text-center pt-3">Bill Not Found</p>
                                ) : (
                                    <>
                                        {finalList.map((item, index) => (

                                            <div className="mt-1 d-flex cart-item-box" key={index}>
                                                {/* <div className="d-inline d-flex align-items-center">
                                                <img className="cart-img" src="./img/item/chicken-biryani.jpg"></img>
                                            </div> */}
                                                <div className="d-inline ps-2 cart-name-box">
                                                    <h5 className="text-center">Mechon Software</h5>
                                                    <br></br>
                                                    <div className="d-flex">
                                                        <p className="d-inline">Date : {item.data}</p>
                                                        <p className="d-inline ps-3">Bill id : {item.id}</p>
                                                    </div>

                                                    <table style={{ width: '100%', textAlign: 'left' }}>
                                                        <thead>
                                                            <tr>
                                                                <th>#</th>
                                                                <th>Item</th>
                                                                <th>Qty</th>
                                                                <th>Rate</th>
                                                                <th>total</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {item.cartItem.length > 0 ? (
                                                                item.cartItem.map((items, index) => (
                                                                    <tr key={items.id || index}>
                                                                        <td>{index + 1}</td>
                                                                        <td>{items.name}</td>
                                                                        <td>{items.quantity}</td>
                                                                        <td>{items.price}</td>

                                                                        <td>{items.quantity * items.price}</td>

                                                                    </tr>
                                                                ))
                                                            ) : (
                                                                <tr>
                                                                    <td colSpan="4">No data available</td>
                                                                </tr>
                                                            )}

                                                            <tr>
                                                                <td></td>
                                                                <td className="pt-2">Sub Total :</td>
                                                                <td></td>
                                                                <td></td>

                                                                <td className="pt-2">{item.price}</td>
                                                            </tr>
                                                            <tr>
                                                                <td></td>
                                                                <td>GST Tax ( 18% ) :</td>
                                                                <td></td>
                                                                <td></td>

                                                                <td>{Number(item.Gst).toFixed(2)}</td>
                                                            </tr>

                                                            <tr className="border-line ">
                                                                <td></td>
                                                                <td className="text-dark-1 pt-2  pb-2">Total :</td>
                                                                <td></td>
                                                                <td> INR </td>

                                                                <td className="text-dark-1 pt-2">{item.totalPricewithGst} </td>
                                                            </tr>
                                                            <tr>
                                                                <td></td>
                                                                <td>Payment Type : </td>
                                                                <td></td>
                                                                <td></td>

                                                                <td>{item.paymentMethod}</td>
                                                            </tr>


                                                        </tbody>
                                                    </table>

                                                    <div className="d-flex">
                                                        <p className="d-inline m-0 p-0">Name :  </p>
                                                        <p className="d-inline  m-0 p-0 ps-3">{item.name}</p>
                                                    </div>
                                                    <div className="d-flex">
                                                        <p className="d-inline  m-0 p-0">Phone number : </p>
                                                        <p className="d-inline  m-0 p-0 ps-3">{item.phone}</p>
                                                    </div>
                                                     <p className="  p-0 m-0  pt-3  text-center">Thank You..</p>







                                                </div>
                                                {/* <div className="d-inline price-box text-center " >
                                                <h6 className="text-end text-grey price-text pt-0">₹{item.price * item.quantity}</h6>
                                                <button className="btn text-end mt-0 pt-0" ><FontAwesomeIcon size='sm' icon={faTrashCan} /></button>

                                            </div> */}

                                            </div>
                                        ))}
                                    </>
                                )}
                            </div>
                        </div>
                        {/* <div style={{ position: 'sticky', bottom: '-16px', }}>
                        <div className="bg-white p-2  mb-2 " style={{ position: 'sticky', bottom: '-16px', }}>
                            <div className="w-100">

                                <h4 className="text-end pt-1">Total : {finalList.reduce((total, item) => total + (item.price * item.quantity), 0)} INR</h4>
                                <p className="text-end mb-0">GST : 18% </p>
                                <p className="text-end mb-0">Total (with 18% tax) : ₹{(finalList.reduce((total, item) => total + (item.quantity * item.price) + 18 / 100, 0) * 1.18).toFixed(0)}</p>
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

                                    <button className="btn  clear-cart" >Clear Bill</button>
                                    <button className="btn add-cart ms-3">Print Bill</button>
                                </div>
                            </div>

                        </div>
                    </div> */}
                    </nav>
                </div>

            </div>
        </div>
    </>);
};

export default BillSearchBox;