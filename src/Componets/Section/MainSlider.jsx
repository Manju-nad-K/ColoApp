import React from "react";
import "./MainSlider.css";

class MainSlider extends React.Component {
    render() {
        return (
            <div className="main_slider">
                <div className="container fill_height">
                    <div className="row align-items-center fill_height">
                        <div className="col">
                            <div className="main_slider_content">

                                <h6>SPRING / SUMMER COLLECTION 2017</h6>
                                <h1>Get up to 30% Off New Arrivals</h1>
                                <div className="red_button shop_now_button">
                                    <a href="#">SHOP NOW</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default MainSlider;
