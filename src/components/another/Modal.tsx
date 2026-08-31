import { createPortal } from "react-dom";
import type { ReactNode } from "react";

const modalNode = document.getElementById("modal") as HTMLElement;

type ModalProps = {
    open: boolean;
    closeModal: () => void;
    children: ReactNode;
};

const renderContent = (props: ModalProps) => {
    return createPortal(
        <div>
            <div
                className="fixed inset-0 z-[999] bg-black/50"
                onClick={props.closeModal}
            />

            <div
                className="
                       fixed
                    left-1/2
                    top-1/2
                    z-[1000]
                    w-[90%]
                    max-w-md
                    -translate-x-1/2
                    -translate-y-1/2
                    rounded-xl
                    bg-white
                    shadow-xl
                "
            >
                <button
                    className="absolute right-[15px] top-[15px] border-0 text-base"
                    onClick={props.closeModal}
                >
                    &times;
                </button>

                {props.children}
            </div>
        </div>,
        modalNode
    );
};

const Modal = (props: ModalProps) => {
    return props.open ? renderContent(props) : null;
};

export default Modal;
