import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {server_url,getCookie} from "../../utils/script.jsx";

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [subtotal, setSubtotal] = useState(0);
    let token=getCookie('userToken');
    useEffect(() => {
        fetchCartData();
    }, []);

    const fetchCartData = async () => {
        try {
            const res = await axios.get(`${server_url}/user/readcartdata`,{
                headers:{Authorization:`Bearer ${token}`}
            });
            const records = res.data.result;

            if (records.length === 0) {
                setCartItems([]);
            } else {
                setCartItems(records);
                const total = records.reduce((acc, item) => acc + item.plant.price * item.quantity, 0);
                setSubtotal(total);
            }
        } catch (error) {
            console.error('Error fetching cart data:', error);
        }
    };

    const updateQuantity = async (action, id, currentQty) => {
        let quantity = currentQty;
        if (action === 'plus' && quantity < 5) quantity++;
        else if (action === 'minus' && quantity > 1) quantity--;

        try {
            await axios.put(`${server_url}/user/updateQuantity/${id}`, { quantity },{
                headers:{Authorization:`Bearer ${token}`}
            });
            fetchCartData();
        } catch (error) {
            console.error('Error updating quantity:', error);
        }
    };

    const deleteCartProduct = async (plantId) => {
        try {
            const res = await axios.delete(`${server_url}/user/delete_cart_item/${plantId}`,{
                headers:{Authorization:`Bearer ${token}`}
            });
            if (res.data.error) {
                toast.error(res.data.message);
            } else {
                toast.success(res.data.message);
                fetchCartData();
            }
        } catch (error) {
            console.error('Error deleting item:', error);
        }
    };

    return (
        <>
            {/* Head includes and header partials should be imported or included above */}


            <main>

{/*banner*/}
                <section
                    className="page-title"
                    style={{backgroundImage: "url(/images2/background/7.jpg)" , height:"300px"}}
                >
                    <div className="auto-container">
                        <h1 className={"mb-4"}>  </h1>
                        <ul className="bread-crumb clearfix">

                        </ul>
                    </div>
                </section>


                <section className="cart-area pt-150 pb-150">
                    <div className="container">
                        <div className="row">
                            {cartItems.length === 0 ? (
                                <div className="offset-md-3 col-md-6">
                                    <h2 id="emptycart" style={{textAlign: 'center'}}>CART IS EMPTY</h2>
                                </div>
                            ) : (
                                // <div className="col-12" id="showtable">
                                //     <form>
                                //         <div className="table-content table-responsive">
                                //             <table className="table">
                                //                 <thead>
                                //                 <tr>
                                //                     <th className="product-thumbnail">Image</th>
                                //                     <th className="cart-product-name">Seed Name</th>
                                //                     <th className="product-price">Unit Price</th>
                                //                     <th className="product-quantity">Quantity</th>
                                //                     <th className="product-subtotal">Total</th>
                                //                     <th className="product-remove">Remove</th>
                                //                 </tr>
                                //                 </thead>
                                //                 <tbody id="viewCart">
                                //                 {cartItems.map((item) => {
                                //                     const amount = item.plant.price * item.quantity;
                                //                     return (
                                //                         <tr key={item.id}>
                                //                             <td className="product-thumbnail">
                                //                                 <a href=""><img src={item.plant.photo} alt=""/></a>
                                //                             </td>
                                //                             <td className="product-name"><a
                                //                                 href="">{item.plant.name}</a></td>
                                //                             <td className="product-price"><span
                                //                                 className="amount">₹{item.plant.price}</span></td>
                                //                             <td className="product-quantity text-center">
                                //                                 <div className="tp-shop-quantity">
                                //                                     <div className="tp-quantity p-relative">
                                //                                         <button type="button"
                                //                                                 className="qty_button cart-minus tp-cart-minus"
                                //                                                 onClick={() => updateQuantity("minus", item.id, item.quantity)}>
                                //                                             <i className="fal fa-minus"></i>
                                //                                         </button>
                                //                                         <input type="text" value={item.quantity}
                                //                                                readOnly/>
                                //                                         <button type="button"
                                //                                                 className="qty_button cart-plus tp-cart-plus"
                                //                                                 onClick={() => updateQuantity("plus", item.id, item.quantity)}>
                                //                                             <i className="fal fa-plus"></i>
                                //                                         </button>
                                //                                     </div>
                                //                                 </div>
                                //                             </td>
                                //                             <td className="product-subtotal"><span
                                //                                 className="amount">₹{amount}</span></td>
                                //                             <td className="product-remove">
                                //                                 <a onClick={() => deleteCartProduct(item.plantId)}
                                //                                    style={{cursor: 'pointer'}}>
                                //                                     <i className="fa fa-times"></i>
                                //                                 </a>
                                //                             </td>
                                //                         </tr>
                                //                     );
                                //                 })}
                                //                 </tbody>
                                //             </table>
                                //         </div>
                                //
                                //         <div className="row justify-content-end">
                                //             <div className="col-xl-5 col-lg-5 col-md-7">
                                //                 <div className="cart-page-total">
                                //                     <h2>Cart totals</h2>
                                //                     <ul className="mb-20">
                                //                         <li>Subtotal ₹<span id="subtotal">{subtotal}</span></li>
                                //                         <li>Shipping ₹<span>50</span></li>
                                //                         <li>Total ₹<span id="total">{subtotal + 50}</span></li>
                                //                     </ul>
                                //                     <a className="tp-btn-theme text-center w-100" href="/user/checkout">
                                //                         <span>Proceed to checkout</span>
                                //                     </a>
                                //                 </div>
                                //             </div>
                                //         </div>
                                //     </form>
                                // </div>


                                <div className="col-12 mt-5" id="showtable">
                                    <form>
                                        <div className="table-responsive">
                                            <table className="table table-bordered align-middle text-center">
                                                <thead className="table-light">
                                                <tr>
                                                    <th>Image</th>
                                                    <th>Plant Name</th>
                                                    <th>Unit Price</th>
                                                    <th>Quantity</th>
                                                    <th>Total</th>
                                                    <th>Remove</th>
                                                </tr>
                                                </thead>
                                                <tbody id="viewCart">
                                                {cartItems.map((item) => {
                                                    const amount = item.plant.price * item.quantity;
                                                    return (
                                                        <tr key={item.id}>
                                                            <td>
                                                                <img src={item.plant.photo} alt="" style={{
                                                                    width: '200px',
                                                                    height: '200px',
                                                                    objectFit: 'cover'
                                                                }}/>
                                                            </td>
                                                            <td>{item.plant.name}</td>
                                                            <td>₹{item.plant.price}</td>
                                                            <td>
                                                                <div
                                                                    className="d-flex justify-content-center align-items-center gap-2">
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-sm btn-outline-secondary"
                                                                        onClick={() => updateQuantity("minus", item.id, item.quantity)}
                                                                    >
                                                                        <i className="fas fa-minus"></i>
                                                                    </button>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control text-center"
                                                                        value={item.quantity}
                                                                        readOnly
                                                                        style={{width: '50px'}}
                                                                    />
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-sm btn-outline-secondary"
                                                                        onClick={() => updateQuantity("plus", item.id, item.quantity)}
                                                                    >
                                                                        <i className="fas fa-plus"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                            <td>₹{amount}</td>
                                                            <td>
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm btn-danger"
                                                                    onClick={() => deleteCartProduct(item.plantId)}
                                                                >
                                                                    <i className="fa fa-times"></i>
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* Cart Totals */}
                                        <div className="row justify-content-end mt-4">
                                            <div className="col-xl-5 col-lg-6 col-md-8">
                                                <div className="border p-4 rounded shadow-sm">
                                                    <h4 className="mb-3">Cart Totals</h4>
                                                    <ul className="list-group mb-3">
                                                        <li className="list-group-item d-flex justify-content-between">
                                                            <span>Subtotal</span>
                                                            <strong>₹{subtotal}</strong>
                                                        </li>
                                                        <li className="list-group-item d-flex justify-content-between">
                                                            <span>Shipping</span>
                                                            <strong>₹50</strong>
                                                        </li>
                                                        <li className="list-group-item d-flex justify-content-between fw-bold">
                                                            <span>Total</span>
                                                            <strong>₹{subtotal + 50}</strong>
                                                        </li>
                                                    </ul>
                                                    <a className="btn btn-success w-100" href="/user/checkout">
                                                        Proceed to Checkout
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>

                            )}
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer and body include partials should be imported or placed below */}
        </>
    );
};

export default Cart;
