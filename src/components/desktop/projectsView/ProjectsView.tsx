import { useState, useEffect, type ComponentType } from "react"
import { fetchProjects } from "../../../utils/ProjectsService"
import type { Project } from "../../../types/Project"
import next from "../../../assets/next-arrow.svg"
import Loader from "../../shared/Loader"
import EmptyCell from "../../shared/EmptyCell"
import ErrorMessage from "../../shared/ErrorMessage"
import "./ProjectsView.css"

interface ProjectsViewProps {
    projectType: string
    title: string
    CellComponent: ComponentType<{ project: Project }>
}

const ProjectsView = ({ projectType, title, CellComponent }: ProjectsViewProps) => {
    const [projects, setProjects] = useState<Project[]>([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await fetchProjects(projectType)
                setProjects(data)
            } catch (loadError) {
                console.error(`Failed to load ${title} projects from "${projectType}":`, loadError)
                const message = loadError instanceof Error ? loadError.message : String(loadError)
                setError(`Error fetching ${title} projects: ${message}`)
            } finally {
                setLoading(false)
            }
        }

        loadProjects()
    }, [projectType, title])

    const goNext = () => {
        setCurrentIndex((prev) => (prev + 1) % projects.length)
    }

    const goPrev = () => {
        setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
    }

    const project = projects[currentIndex]

    return (
        <div className="projects-container">
            <div className="projects-left">
                <h2>{title}</h2>
            </div>
            <div className="projects-right">
                {loading ? (
                    <div className="projects-loader">
                        <Loader />
                    </div>
                ) : error ? (
                    <div className="projects-error">
                        <ErrorMessage message={error} />
                    </div>
                ) : projects.length === 0 ? (
                    <div className="projects-empty">
                        <EmptyCell name={title} />
                    </div>
                ) : (
                    <>
                        {projects.length > 1 && (
                            <button className="nav-button" onClick={goPrev}>
                                <img src={next} alt="Prev" id="backArrow" />
                            </button>
                        )}

                        <CellComponent project={project} />

                        {projects.length > 1 && (
                            <button className="nav-button" onClick={goNext}>
                                <img src={next} alt="Next" />
                            </button>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default ProjectsView
