import "./TopMobileBar.css"
import homeIcon from "../../../assets/ad-plank.svg";
import { Screen } from "../../../types/Screen";

interface TopMobileBarProps {
    onNavigate: (screen: Screen) => void
}

export default function TopMobileBar({ onNavigate }: TopMobileBarProps) {
    return (
        <div className="bar-container">
            <div className="left">
                <button
                    className="home-button"
                    aria-label="Home"
                    onClick={() => onNavigate(Screen.Home)}
                >
                    <img src={homeIcon} alt="" />
                </button>
            </div>
            <div className="center">
                Portfolio
            </div>
            <div className="right">{/* empty to keep balance */}</div>
        </div>
    )
}
