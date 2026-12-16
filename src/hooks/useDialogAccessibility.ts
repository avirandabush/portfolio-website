import { useEffect, useRef, type RefObject } from "react"

const focusableSelector = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
].join(",")

export const useDialogAccessibility = (
    dialogRef: RefObject<HTMLElement | null>,
    onClose: () => void,
) => {
    const onCloseRef = useRef(onClose)

    useEffect(() => {
        onCloseRef.current = onClose
    }, [onClose])

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return

        const previouslyFocused = document.activeElement
        const getFocusableElements = () =>
            Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector))
        const focusableElements = getFocusableElements()
        ;(focusableElements[0] ?? dialog).focus()

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault()
                onCloseRef.current()
                return
            }

            if (event.key !== "Tab") return

            const elements = getFocusableElements()
            if (elements.length === 0) {
                event.preventDefault()
                dialog.focus()
                return
            }

            const first = elements[0]
            const last = elements[elements.length - 1]
            const focusIsInside = dialog.contains(document.activeElement)

            if (event.shiftKey && (!focusIsInside || document.activeElement === first)) {
                event.preventDefault()
                last.focus()
            } else if (!event.shiftKey && (!focusIsInside || document.activeElement === last)) {
                event.preventDefault()
                first.focus()
            }
        }

        dialog.addEventListener("keydown", handleKeyDown)
        return () => {
            dialog.removeEventListener("keydown", handleKeyDown)
            if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
        }
    }, [dialogRef])
}
