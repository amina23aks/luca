import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Container, Row, Col } from "reactstrap";

import "../styles/checkout.css";

const Checkout = () => {
  const [notice, setNotice] = useState("");
  const cartTotalAmount = useSelector((state) => state.cart.totalAmount);
  const shippingCost = 30;
  const totalAmount = cartTotalAmount + shippingCost;
  const submitHandler = (e) => {
    e.preventDefault();
    setNotice("Demo checkout only. No payment or order has been submitted.");
  };
  return (
    <section>
      <Container>
        <Row>
          <Col lg="8" md="6">
            <h6 className="mb-4">Shipping Address</h6>
            <p className="prototype-status">
              Demo checkout — online payment is not connected.
            </p>
            {notice && <p role="status">{notice}</p>}
            <form className="checkout__form" onSubmit={submitHandler}>
              <div className="form__group">
                <input type="text" placeholder="Enter your name" required />
              </div>

              <div className="form__group">
                <input type="email" placeholder="Enter your email" required />
              </div>
              <div className="form__group">
                <input type="tel" placeholder="Phone number" required />
              </div>
              <div className="form__group">
                <input type="text" placeholder="Country" required />
              </div>
              <div className="form__group">
                <input type="text" placeholder="City" required />
              </div>

              <button type="submit" className="addTOCart__btnC">
                Payment
              </button>
            </form>
          </Col>

          <Col lg="4" md="6">
            <div className="checkout__bill">
              <h6 className="d-flex align-items-center justify-content-between mb-3">
                Subtotal: <span>{cartTotalAmount}DA</span>
              </h6>
              <h6 className="d-flex align-items-center justify-content-between mb-3">
                Shipping: <span>{shippingCost}DA</span>
              </h6>
              <div className="checkout__total">
                <h5 className="d-flex align-items-center justify-content-between">
                  Total: <span>{totalAmount}DA</span>
                </h5>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Checkout;
