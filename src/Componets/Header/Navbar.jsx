
import React from "react";
import "./Navbar.css"

class Navbar extends React.Component {

    logoFirstLogo = "COLO";
    logoSecLogo = "SHOP";


    render() {
        return (
            <nav className="nav-main-container">
                <div>
                    <span style={{ color: "black", fontWeight: "bold" }}>{this.logoFirstLogo}</span>
                    <span style={{ color: "red", fontWeight: "bold" }}>{this.logoSecLogo}</span></div>
                <div className="nav-sub-container2">
                    <p>HOME</p>
                    <p>SHOP</p>
                    <p>PROMOTION</p>
                    <p>PAGES</p>
                    <p>BLOG</p>
                    <p>CONTACT</p>
                </div>

            </nav>
        )
    }
}
export default Navbar