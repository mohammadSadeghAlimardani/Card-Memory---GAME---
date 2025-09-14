import checkWin from "./checkWin";

let urls = [];
const checkCards = (src, images, setImages, clickAudioRef, sameCardsRef) => {
    clickAudioRef.current.play();
    urls.push(src);
    if (urls.length === 2) {
        if (urls[0] === urls[1]) {
            sameCardsRef.current.play();
            setTimeout(() => {
                const newImages = images.map((image) => {
                    const newImage = { ...image };
                    if (newImage.src === urls[0] || newImage.src === urls[1]) {
                        newImage.visibility = "hidden";
                    }
                    return newImage;
                });
                setImages(newImages);
                checkWin(newImages);
                urls = [];
            }, 750);
        } else {
            setTimeout(() => {
                const newImages = images.map((image) => {
                    const newImage = { ...image };
                    if (newImage.src === urls[0] || newImage.src === urls[1]) {
                        newImage.initialRotate = false;
                    }
                    return newImage;
                });
                setImages(newImages);
            }, 750);
            urls = [];
        }
    }
};
export default checkCards;
