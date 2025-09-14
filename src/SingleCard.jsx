import { useRef, useState } from "react";
import { FaLeaf } from "react-icons/fa";
import checkCards from "./checkCards";

import clickAudio from "./audios/click.mp3";
import sameCards from "./audios/sameCards.mp3";

const SingleCard = (props) => {
    const { setImages, currentImage, images } = props;
    const { src, visibility, initalRotate } = currentImage;

    const [isRotated, setIsRotated] = useState(initalRotate);

    const clickAudioRef = useRef(null);
    const sameCardsRef = useRef(null);

    return (
        <>
            <audio ref={clickAudioRef} src={clickAudio}></audio>
            <audio ref={sameCardsRef} src={sameCards}></audio>
            <div
                style={{
                    visibility: visibility,
                }}
                onClick={() => {
                    setIsRotated(true);
                    checkCards(
                        src,
                        images,
                        setImages,
                        clickAudioRef,
                        sameCardsRef
                    );
                }}
                className={isRotated ? "single-card rotated" : "single-card"}
            >
                <div className="front">
                    <FaLeaf />
                </div>
                <div className="back">
                    <img src={src} />
                </div>
            </div>
        </>
    );
};

export default SingleCard;
