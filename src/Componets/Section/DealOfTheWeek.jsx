import React, { useEffect, useState } from "react";
import "./DealOfTheWeek.css";

const DealOfTheWeek = () => {
    const calculateTimeLeft = () => {
        const difference = +new Date("2025-10-26") - +new Date();
        let timeLeft = {};
        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="deal-container">
            <div className="deal-left">
                <img
                    src="deal_ofthe_week.png"
                    alt="Deal Item"
                />
            </div>
            <div className="deal-right">
                <h2>Deal Of The Week</h2>
                <div className="underline"></div>
                <div className="countdown">
                    <div className="time-box">
                        <span className="time">{timeLeft.days || 0}</span>
                        <p>Day</p>
                    </div>
                    <div className="time-box">
                        <span className="time">{timeLeft.hours || 0}</span>
                        <p>Hours</p>
                    </div>
                    <div className="time-box">
                        <span className="time">{timeLeft.minutes || 0}</span>
                        <p>Mins</p>
                    </div>
                    <div className="time-box">
                        <span className="time">{timeLeft.seconds || 0}</span>
                        <p>Sec</p>
                    </div>
                </div>
                <button className="shop-btn">SHOP NOW</button>
            </div>
        </div>
    );
};

export default DealOfTheWeek;
