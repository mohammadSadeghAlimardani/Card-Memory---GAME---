import { memo } from "react";
import { FaStar } from "react-icons/fa";

const Modal = ({ showModal, isWin }) => {
    return (
        <>
            <div className={showModal ? "modal show-modal" : "modal"}>
                <div className="modal-center section-center">
                    {isWin ? (
                        <>
                            <p>congratulation!</p>
                            <ul>
                                <li>
                                    <FaStar />
                                </li>
                                <li>
                                    <FaStar />
                                </li>
                                <li>
                                    <FaStar />
                                </li>
                            </ul>
                        </>
                    ) : (
                        <p>you lost</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default memo(Modal);
