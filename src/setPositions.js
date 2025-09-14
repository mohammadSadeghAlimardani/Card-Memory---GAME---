import blueBenz from "./images/blue-benz.jpg";
import bodyOfWater from "./images/body-of-water.jpg";
import butterCookie from "./images/butter-cookie.jpg";
import grayBenz from "./images/gray-benz.jpg";
import lakeInForest from "./images/lake-in-forest.jpg";
import orangeWhiteCat from "./images/orange-white-cat.jpg";
import sleepingCat from "./images/sleeping-cat.jpg";
import whiteRoundCake from "./images/white-round-cake.jpg";

let images = [
    blueBenz,
    bodyOfWater,
    butterCookie,
    grayBenz,
    lakeInForest,
    orangeWhiteCat,
    sleepingCat,
    whiteRoundCake,
];

images = images.concat(images);

const setPositions = () => {
    const positions = [];
    const size = 16;
    let flag = true;
    while (flag) {
        const randomPosition = parseInt(Math.random() * size);
        if (!positions.includes(randomPosition)) {
            positions.push(randomPosition);
        }
        if (positions.length === size) {
            flag = false;
        }
    }

    let newImages = [];
    for (let index = 0; index < size; index++) {
        newImages[index] = {};
        newImages[index].src = images[positions[index]] || clock;
        newImages[index].visibility = "visible";
        newImages[index].initialRotate = false;
    }
    return newImages;
};
export default setPositions;
