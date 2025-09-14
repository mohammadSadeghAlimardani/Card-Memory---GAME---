const checkWin = (images) => {
    if (images.length === 0) {
        return false;
    }
    if (images === undefined) {
        return false;
    }
    const isWin = images.every((image) => image.visibility === "hidden");
    return isWin;
};
export default checkWin;
