import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 

function TheBirthdayLetter() {
    const navigate = useNavigate();
    const [popupImage, setPopupImage] = useState(null);

    const openPopup = (imageSrc) => {
        setPopupImage(imageSrc);
    };

    const closePopup = () => {
        setPopupImage(null);
    };

    return (
        <div className="app">
            <div className="paper">
                <div className="letter">
                    <p>Happy birthday my big ass Triet Le Minh!</p>
                    <p>
                        Bbi i love u so much. U passed one more chapter in ur life. 
                        Now is the next one, i hope this new journey would be so much better, ik u can do it bcs i
                        believe in u.
                        ik this present is not purfect, but bbi i did my bezt!
                        i’ve been proud of u since day one, and that’s never changed — not even a little.
                        Cant wait to see u and celebrate this!
                    </p>
                    <p>
                       i’ll always be right here — love u sooo much.
Let’s stay stuck together, be nice to each other, and speedrun our Asia travel goals, okay? 
                    </p>
                    <p style={{ textAlign: "right" }}>Your muse,</p>
                    <p style={{ textAlign: "right" }}>Josie</p>
                </div>
            </div>

            <div className="title">
                <p>Wanna look back a bit?</p>
            </div>
            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/us.jpg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">our masterpiece</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/us1.jpg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">PT trip</span>
                </button>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/us2.jpg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">ilu</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/us3.jpg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">our 1st ptb</span>
                </button>
            </div>

            <button className="btn" onClick={() => navigate("/")}>
                That's It!
            </button>

            {popupImage && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                        <img src={popupImage} alt="Popup" className="popup-image" />
                        <button className="close-btn" onClick={closePopup}>X</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TheBirthdayLetter;
