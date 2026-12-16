import { useRef, type ComponentType } from "react";
import "./AboutModal.css";
import { useDialogAccessibility } from "../../../hooks/useDialogAccessibility";

interface AboutModalProps {
    title: string
    CellComponent: ComponentType<{ onClose: () => void }>
    onClose: () => void;
}

export default function AboutModal({ title, CellComponent, onClose }: AboutModalProps) {
    const dialogRef = useRef<HTMLDivElement>(null)

    useDialogAccessibility(dialogRef, onClose)

    return (
        <div className="modal-overlay" onClick={event => {
            if (event.target === event.currentTarget) onClose()
        }}>
            <div
                ref={dialogRef}
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="about-modal-title"
                tabIndex={-1}
            >
                <div className="modal-header">
                    <h2 id="about-modal-title">{title}</h2>
                    <button className="modal-close" aria-label="Close About" onClick={onClose}>✕</button>
                </div>
                <div className="modal-body"><div className="modal-body">
                    <CellComponent onClose={onClose} />
                </div>

                </div>
            </div>
        </div>
    );
}
