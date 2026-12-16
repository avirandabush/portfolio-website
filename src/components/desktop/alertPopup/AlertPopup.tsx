import { useRef } from "react"
import "./AlertPopup.css"
import { useDialogAccessibility } from "../../../hooks/useDialogAccessibility"

interface AlertPopupProps {
  title: string
  body: string
  onClose: () => void
}

export default function AlertPopup({ title, body, onClose }: AlertPopupProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useDialogAccessibility(dialogRef, onClose)

  return (
    <div className="alert-popup-overlay" onClick={event => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div
        ref={dialogRef}
        className="alert-popup-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="alert-popup-title"
        tabIndex={-1}
      >
        <h3 id="alert-popup-title">{title}</h3>
        <p>{body}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  )
}
