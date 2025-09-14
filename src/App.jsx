import { useEffect, useRef, useState } from "react";
import "./App.css";
import setPositions from "./setPositions";
import Cards from "./Cards";
import Modal from "./Modal";
import checkWin from "./checkWin";

import winAudio from "./audios/win.mp3";
import gameOverAudio from "./audios/gameOver.mp3";
import countdownAudio from "./audios/countdown.mp3";

const App = () => {
    const [images, setImages] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [countdown, setCountdown] = useState(35);
    const [isWin, setIsWin] = useState(false);

    const countdownAudioref = useRef(null);
    const winAudioRef = useRef(null);
    const gameOverAudioRef = useRef(null);

    const stopWatchID_Ref = useRef(null);

    useEffect(() => {
        stopWatchID_Ref.current = setInterval(() => {
            setCountdown((oldState) => {
                let newState = oldState - 1;
                if (newState === 4) {
                    countdownAudioref.current.play();
                }
                if (newState <= 0) {
                    setShowModal(true);
                    gameOverAudioRef.current.play();
                    clearInterval(stopWatchID_Ref.current);
                    return 0;
                }
                return newState;
            });
        }, 1000);
        setImages(setPositions());
    }, []);

    useEffect(() => {
        setIsWin(checkWin(images));
        if (checkWin(images)) {
            winAudioRef.current.play();
            setShowModal(true);
            clearInterval(stopWatchID_Ref.current);
        }
    }, [images]);

    return (
        <main>
            <audio ref={countdownAudioref} src={countdownAudio}></audio>
            <audio ref={gameOverAudioRef} src={gameOverAudio}></audio>
            <audio ref={winAudioRef} src={winAudio}></audio>
            <Modal showModal={showModal} images={images} isWin={isWin} />
            <div className="game">
                <div className="section-center game-center">
                    <h1 className="title">Memory Card Game</h1>
                    <h3 className="countdown">{countdown}</h3>
                    {<Cards images={images} setImages={setImages} />}
                </div>
            </div>
        </main>
    );
};

export default App;
