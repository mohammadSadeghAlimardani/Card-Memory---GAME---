import { nanoid } from "nanoid";
import SingleCard from "./SingleCard";
import { memo } from "react";

const Cards = ({ images, setImages }) => {
    return (
        <div className="cards">
            {images.map((currentImage) => {
                return (
                    <SingleCard
                        key={nanoid()}
                        setImages={setImages}
                        images={images}
                        currentImage={currentImage}
                    />
                );
            })}
        </div>
    );
};

export default memo(Cards);
