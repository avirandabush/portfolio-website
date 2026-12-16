import { useEffect, useRef, useState, type ComponentType } from "react";
import "./ProjectsModal.css";
import type { Project } from "../../../types/Project";
import { fetchProjects } from "../../../utils/ProjectsServise";
import Loader from "../../shared/Loader";
import EmptyCell from "../../shared/EmptyCell";
import ErrorMessage from "../../shared/ErrorMessage";
import { useDialogAccessibility } from "../../../hooks/useDialogAccessibility";

interface ProjectsModalProps {
    projectType: string
    title: string
    CellComponent: ComponentType<{ project: Project }>
    onClose: () => void;
}

export default function ProjectsModal({ projectType, title, CellComponent, onClose }: ProjectsModalProps) {
    const [projects, setProjects] = useState<Project[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const dialogRef = useRef<HTMLDivElement>(null)

    useDialogAccessibility(dialogRef, onClose)

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await fetchProjects(projectType)
                setProjects(data)
            } catch {
                setError("Error fetching projects")
            } finally {
                setLoading(false)
            }
        }

        loadProjects()
    }, [projectType])

    return (
        <div className="modal-overlay" onClick={event => {
            if (event.target === event.currentTarget) onClose()
        }}>
            <div
                ref={dialogRef}
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="projects-modal-title"
                tabIndex={-1}
            >
                <div className="modal-header">
                    <h2 id="projects-modal-title">{title}</h2>
                    <button className="modal-close" aria-label={`Close ${title} projects`} onClick={onClose}>✕</button>
                </div>
                <div className="modal-body"><div className="modal-body">
                    {loading && <Loader />}
                    {error && <ErrorMessage message={error} />}
                    {!loading && !error && projects.length === 0 && <EmptyCell name={title} />}

                    {!loading && !error && projects.length > 0 && (
                        <div className="projects-list">
                            {projects.map(project => (
                                <CellComponent key={project.id} project={project} />
                            ))}
                        </div>
                    )}
                </div>

                </div>
            </div>
        </div>
    );
}
