import { useState } from "react"
import "./VideoPreview.css"

interface VideoPreviewProps {
    src: string
    title: string
}

export default function VideoPreview({ src, title }: VideoPreviewProps) {
    const [failedSrc, setFailedSrc] = useState<string | null>(null)

    if (failedSrc === src) {
        return (
            <div className="video-preview-fallback" role="status">
                Preview unavailable
            </div>
        )
    }

    return (
        <video
            src={src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={`${title} video preview`}
            onError={() => setFailedSrc(src)}
        />
    )
}
