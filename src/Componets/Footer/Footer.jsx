import React from "react";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">

            <div className="newsletter">
                <div className="newsletter-text">
                    <h3>Newsletter</h3>
                    <p>Subscribe to our newsletter and get 20% off your first purchase</p>
                </div>
                <div className="newsletter-form">
                    <input type="email" placeholder="Your email" />
                    <button>SUBSCRIBE</button>
                </div>
            </div>


            <div className="footer-bottom">
                <div className="footer-links">
                    <a href="#">Blog</a>
                    <a href="#">FAQs</a>
                    <a href="#">Contact us</a>
                </div>

                <div className="footer-socials">
                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fab fa-instagram"></i></a>
                    <a href="#"><i className="fab fa-skype"></i></a>
                    <a href="#"><i className="fab fa-pinterest-p"></i></a>
                </div>
            </div>


            <div className="footer-copy">
                <p>
                    ©2018 All Rights Reserved. Made with by{" "}
                    <a href="https://colorlib.com" target="_blank" rel="noreferrer">
                        Colorlib
                    </a>{" "}
                    & distributed by{" "}
                    <a href="https://themewagon.com" target="_blank" rel="noreferrer">
                        ThemeWagon
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
