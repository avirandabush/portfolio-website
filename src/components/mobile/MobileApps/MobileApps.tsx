import "./MobileApps.css"
import { lazy, Suspense, useState } from "react"
import { downloadCv } from "../../../utils/files"
import DockButton from "../../desktop/dockButton/DockButton"
import Loader from "../../shared/Loader"
import appleIcon from "../../../assets/apple.svg"
import androidIcon from "../../../assets/android.svg"
import reactIcon from "../../../assets/react.svg"
import otherIcon from "../../../assets/brackets-code.svg"
import cvIcon from "../../../assets/file-cv.svg"
import infoIcon from "../../../assets/info.svg"

const ProjectsModal = lazy(() => import("../ProjectsModal/ProjectsModal"))
const AboutModal = lazy(() => import("../AboutModal/AboutModal"))
const AboutScreen = lazy(() => import("../../../layouts/AboutScreen"))
const ProjectsMobileCell = lazy(() => import("../ProjectsMobileCell/ProjectsMobileCell"))

type ModalState =
    | { type: "projects"; title: string; projectType: string }
    | { type: "about"; title: string }

export default function MobileApps() {
    const [modalState, setModalState] = useState<ModalState | null>(null)

    const openProjectsModal = (title: string, projectType: string) => {
        setModalState({ type: "projects", title, projectType })
    }

    const openAboutModal = (title: string) => {
        setModalState({ type: "about", title })
    }

    const closeModal = () => setModalState(null)

    const handleDownloadCv = () => downloadCv()

    return (
        <>
            <div className="mobile-apps-container">
                <DockButton
                    icon={appleIcon}
                    alt="iOS Projects"
                    onClick={() => openProjectsModal("iOS", "ios")}
                />
                <DockButton
                    icon={androidIcon}
                    alt="Android Projects"
                    onClick={() => openProjectsModal("Android", "android")}
                />
                <DockButton
                    icon={reactIcon}
                    alt="React Projects"
                    onClick={() => openProjectsModal("React", "react")}
                />
                <DockButton
                    icon={otherIcon}
                    alt="Other Projects"
                    onClick={() => openProjectsModal("Other", "other")}
                />
                <DockButton icon={cvIcon} alt="CV" onClick={handleDownloadCv} />
                <DockButton
                    icon={infoIcon}
                    alt="About"
                    onClick={() => openAboutModal("About Me")}
                />
            </div>

            {modalState?.type === "projects" && (
                <Suspense fallback={<div className="mobile-modal-loading"><Loader /></div>}>
                    <ProjectsModal
                        projectType={modalState.projectType}
                        title={modalState.title}
                        CellComponent={ProjectsMobileCell}
                        onClose={closeModal}
                    />
                </Suspense>
            )}

            {modalState?.type === "about" && (
                <Suspense fallback={<div className="mobile-modal-loading"><Loader /></div>}>
                    <AboutModal
                        title={modalState.title}
                        CellComponent={AboutScreen}
                        onClose={closeModal}
                    />
                </Suspense>
            )}
        </>
    )
}
