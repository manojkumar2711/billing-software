import React, { useEffect, useState } from "react";
import AddCart from "./cart/add-to-cart";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faTrashCan } from '@fortawesome/free-regular-svg-icons';



const ItemData = [
    { id: 1, type: "biryani", name: "Chicken Biryani", price: 100, img: "https://images.pexels.com/photos/1234567/pexels-photo-1234567.jpeg", quantity: 57 },
    { id: 2, type: "biryani", name: "Mutton Biryani", price: 150, img: "https://images.pexels.com/photos/2345678/pexels-photo-2345678.jpeg", quantity: 40 },
    { id: 3, type: "biryani", name: "Veg Biryani", price: 90, img: "https://images.pexels.com/photos/3456789/pexels-photo-3456789.jpeg", quantity: 70 },
    { id: 4, type: "starter", name: "Chicken 65", price: 120, img: "https://images.pexels.com/photos/4567890/pexels-photo-4567890.jpeg", quantity: 35 },
    { id: 5, type: "starter", name: "Paneer Tikka", price: 130, img: "https://images.pexels.com/photos/5678901/pexels-photo-5678901.jpeg", quantity: 45 },
    { id: 6, type: "starter", name: "Fish Fry", price: 160, img: "https://images.pexels.com/photos/6789012/pexels-photo-6789012.jpeg", quantity: 25 },
    { id: 7, type: "curry", name: "Butter Chicken", price: 140, img: "https://images.pexels.com/photos/7890123/pexels-photo-7890123.jpeg", quantity: 60 },
    { id: 8, type: "curry", name: "Paneer Butter Masala", price: 120, img: "https://images.pexels.com/photos/8901234/pexels-photo-8901234.jpeg", quantity: 55 },
    { id: 9, type: "curry", name: "Dal Tadka", price: 80, img: "https://images.pexels.com/photos/9012345/pexels-photo-9012345.jpeg", quantity: 75 },
    { id: 10, type: "rice", name: "Jeera Rice", price: 60, img: "https://images.pexels.com/photos/0123456/pexels-photo-0123456.jpeg", quantity: 90 },
    { id: 11, type: "rice", name: "Fried Rice", price: 110, img: "https://images.pexels.com/photos/1234567/pexels-photo-1234567.jpeg", quantity: 65 },
    { id: 12, type: "rice", name: "Ghee Rice", price: 95, img: "https://images.pexels.com/photos/2345678/pexels-photo-2345678.jpeg", quantity: 50 },
    { id: 13, type: "drink", name: "Lassi", price: 40, img: "https://images.pexels.com/photos/3456789/pexels-photo-3456789.jpeg", quantity: 100 },
    { id: 14, type: "drink", name: "Masala Chai", price: 25, img: "https://images.pexels.com/photos/4567890/pexels-photo-4567890.jpeg", quantity: 120 },
    { id: 15, type: "drink", name: "Cold Coffee", price: 60, img: "https://images.pexels.com/photos/5678901/pexels-photo-5678901.jpeg", quantity: 85 },
    { id: 16, type: "dessert", name: "Gulab Jamun", price: 50, img: "https://images.pexels.com/photos/6789012/pexels-photo-6789012.jpeg", quantity: 45 },
    { id: 17, type: "dessert", name: "Rasmalai", price: 70, img: "https://images.pexels.com/photos/7890123/pexels-photo-7890123.jpeg", quantity: 30 },
    { id: 18, type: "dessert", name: "Kheer", price: 60, img: "https://images.pexels.com/photos/8901234/pexels-photo-8901234.jpeg", quantity: 40 },
    { id: 19, type: "snack", name: "Samosa", price: 20, img: "https://images.pexels.com/photos/9012345/pexels-photo-9012345.jpeg", quantity: 200 },
    { id: 20, type: "snack", name: "Pakora", price: 30, img: "https://images.pexels.com/photos/0123456/pexels-photo-0123456.jpeg", quantity: 180 },
    { id: 21, type: "snack", name: "Vada Pav", price: 25, img: "https://images.pexels.com/photos/1234567/pexels-photo-1234567.jpeg", quantity: 150 },
    { id: 22, type: "bread", name: "Naan", price: 25, img: "https://images.pexels.com/photos/2345678/pexels-photo-2345678.jpeg", quantity: 90 },
    { id: 23, type: "bread", name: "Tandoori Roti", price: 20, img: "https://images.pexels.com/photos/3456789/pexels-photo-3456789.jpeg", quantity: 95 },
    { id: 24, type: "bread", name: "Paratha", price: 30, img: "https://images.pexels.com/photos/4567890/pexels-photo-4567890.jpeg", quantity: 70 }
];







const Billing = () => {
    const [cart, setCart] = useState(() => {
        const storeDate = localStorage.getItem('cart');
        return storeDate ? JSON.parse(storeDate) : [];
    });
    const [BillDataBase, setBillDateBase] = useState(() => {
        const billData = localStorage.getItem('BillDataBase');
        return billData ? JSON.parse(billData) : [];
    });

    const [name, setName] = useState();
    const [phoneNumber, setPhoneNumber] = useState();

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        setCart((data) => {
            const exists = data.find((item) => item.id === product.id);
            if (exists) {
                console.log(product);
                return data.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);

            }

            return [...data, { ...product, quantity: 1 }];
        })
    }

    const addQuantity = (product) => {

        setCart((data) =>
            data.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        );


    }


    const removeQuantity = (product) => {
        setCart((data) => data.map((item) => item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item));
    }







    const removeItem = (product) => {
        setCart((data) => data.filter((item) => item.id !== product.id));
    }

    const clearCart = () => {
        setCart([]);
    }

    const bill = () => {
        const total = cart.reduce((total, item) => (total + (item.price * item.quantity)), 0);
        const gst = total * 0.18;
        const totalPlusTax = total + gst;


        const paymentMethod = document.querySelector('input[name="inlineRadioOptions"]:checked')?.nextSibling?.textContent || "Unknown";
        const newBill = {
            id: Number(String(Date.now()).slice(-5)),
            name: name,
            phone: phoneNumber,
            noItem: cart.length,
            cartItem: cart,
            price: total,
            Gst: gst,
            totalPricewithGst: totalPlusTax,
            paymentMethod: paymentMethod,
            data: new Date().toLocaleString(),
        }
        const updatedBill = [...BillDataBase, newBill];
        setBillDateBase(updatedBill);
        localStorage.setItem("BillDataBase", JSON.stringify(updatedBill));
        alert("Bill  success");
        setCart([]);
    };


    return (
        <>



            <div className="d-flex bg-light" style={{ height: 'calc(100vh - 130px)' }}>

                {/* Main Content */}
                <main className="flex-grow-1 " style={{ overflowY: 'auto', height: 'calc(100vh - 130px)', width: '75%' }}>
                    <h2>Main Content</h2>
                    <div className="d-flex justify-content-center ">
                        <div className="d-flex  flex-row flex-wrap  gap-1">

                            {ItemData.map(item => (
                                <div className="p-3 item-box" key={item.id}>
                                    <img className="img-fluid item-img" src="./img/item/chicken-biryani.jpg"></img>
                                    <h5 className="pt-1">{item.name}</h5>
                                    <p ><span>Rs : </span>₹ {item.price} </p>
                                    <button className="btn add-cart" onClick={() => addToCart(item)}>Add to Cart</button>
                                </div>
                            )

                            )
                            }


                        </div>
                    </div>



                    {/* {Array.from({ length: 100 }, (_, i) => (
                        <p key={i}>Line {i + 1}</p>
                    ))} */}
                </main>

                {/* Right Navbar */}
                <nav
                    className=" p-2 pb-0 pe-2 pt-0"
                    style={{
                        width: '400px',
                        position: 'sticky',
                        top: '56px',
                        height: 'calc(100vh - 130px)',
                        overflowY: 'auto'
                    }}
                >     <div className="bg-blue m-0" style={{ position: 'sticky', top: '0px' }}>
                        <h5 className="text-center " >Current Order</h5>
                    </div>

                    <div>
                        <div className="flex-grow-1 p-1" style={{ overflowY: 'auto' }}>

                            {cart.length === 0 ? (
                                <p className="text-center pt-3">Cart is empty</p>
                            ) : (
                                <>
                                    {cart.map((item, index) => (

                                        <div className="mt-1 d-flex cart-item-box" key={index}>
                                            <div className="d-inline d-flex align-items-center">
                                                <img className="cart-img" src="./img/item/chicken-biryani.jpg"></img>
                                            </div>
                                            <div className="d-inline ps-2 cart-name-box">
                                                <h5 className="mb-2">{item.name}</h5>
                                                <span className="price-text ps-2">₹{item.price}</span>

                                                <span><button className="btn plus-btn-1 ms-4" onClick={() => removeQuantity(item)} disabled={item.quantity === 1} >-</button></span>
                                                <span className="fs-6 p-2">{item.quantity}</span>
                                                <span><button className="btn plus-btn " onClick={() => addQuantity(item)}>+</button></span>


                                            </div>
                                            <div className="d-inline price-box text-center " >
                                                <h6 className="text-end text-grey price-text pt-0">₹{item.price * item.quantity}</h6>
                                                <button className="btn text-end mt-0 pt-0" onClick={() => removeItem(item)}><FontAwesomeIcon size='sm' icon={faTrashCan} /></button>

                                            </div>

                                        </div>
                                    ))}
                                </>
                            )}
                        </div>
                    </div>
                    <div style={{ position: 'sticky', bottom: '-16px', }}>
                        <div className="bg-white p-2  mb-2 " style={{ position: 'sticky', bottom: '-16px', }}>
                            <div className="w-100">

                                <h4 className="text-end pt-1">Total : {cart.reduce((total, item) => total + (item.price * item.quantity), 0)} INR</h4>
                                <p className="text-end mb-0">GST : 18% </p>
                                <p className="text-end mb-0">Total (with 18% tax) : ₹{(cart.reduce((total, item) => total + (item.quantity * item.price) + 18 / 100, 0) * 1.18).toFixed(0)}</p>
                                <form className="text-end" onSubmit={bill}>


                                    <div className="text-end">


                                        <div class="form-check form-check-inline">
                                            <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1" />
                                            <label class="form-check-label" for="inlineRadio1">G pay</label>
                                        </div>
                                        <div class="form-check form-check-inline">
                                            <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option2" />
                                            <label class="form-check-label" for="inlineRadio2">Cash</label>
                                        </div>
                                        <div class="form-check form-check-inline">
                                            <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio3" value="option3" />
                                            <label class="form-check-label" for="inlineRadio3">Card</label>
                                        </div>
                                    </div>

                                    <div className="d-flex">
                                        <input className="m-2 d-line w-50" type="text" placeholder="Enter Name" onChange={(e) => { setName(e.target.value) }} required />

                                        <input className="m-2  d-line" type="text" placeholder="Enter Phone Number" onChange={(e) => { setPhoneNumber(e.target.value) }} inputMode="numeric" required />


                                    </div>
                                    <div className=" d-flex mt-2 mb-2 align-items-end text-end justify-content-end">

                                        <button className="btn  clear-cart" onClick={clearCart} >Clear Bill</button>
                                        <button className="btn add-cart ms-3" type="submit" >Print Bill</button>
                                    </div>

                                </form>
                            </div>

                        </div>
                    </div>
                </nav>
            </div>



        </>
    );
}
export default Billing;