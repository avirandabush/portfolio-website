import { collection, getDocs, query, orderBy, Timestamp, type DocumentData } from "firebase/firestore"
import { db } from "../utils/firebase"
import type { Project } from "../types/Project"

const isProjectType = (value: unknown): value is Project["type"] =>
    value === "ios" || value === "android" || value === "desktop"

const invalidProjectField = (id: string, field: string): never => {
    throw new Error(`Invalid project document "${id}": ${field}`)
}

const parseProject = (id: string, data: DocumentData): Project => {
    const getRequiredString = (field: string): string => {
        const value = data[field]
        if (typeof value !== "string" || value.trim() === "") {
            return invalidProjectField(id, field)
        }
        return value
    }

    const name = getRequiredString("name")
    const description = getRequiredString("description")
    const videoUrl = getRequiredString("videoUrl")
    const codeUrl = getRequiredString("codeUrl")
    if (!(data.createdAt instanceof Timestamp)) {
        return invalidProjectField(id, "createdAt")
    }

    const createdAt = data.createdAt.toDate()
    if (Number.isNaN(createdAt.getTime())) {
        return invalidProjectField(id, "createdAt")
    }

    let tags: string[]
    if (Array.isArray(data.tags)) {
        if (!data.tags.every((tag: unknown): tag is string => typeof tag === "string")) {
            return invalidProjectField(id, "tags")
        }
        tags = data.tags.map((tag: string) => tag.trim())
    } else if (typeof data.tags === "string") {
        tags = data.tags.split(",").map((tag: string) => tag.trim())
    } else if (data.tags === undefined) {
        tags = []
    } else {
        return invalidProjectField(id, "tags")
    }

    if (!isProjectType(data.type)) {
        return invalidProjectField(id, "type")
    }

    const liveUrl = data.liveUrl
    if (liveUrl !== undefined && typeof liveUrl !== "string") {
        return invalidProjectField(id, "liveUrl")
    }

    return {
        id,
        name,
        description,
        videoUrl,
        codeUrl,
        ...(typeof liveUrl === "string" ? { liveUrl } : {}),
        createdAt,
        tags,
        type: data.type,
    }
}

export const fetchProjects = async (collectionName: string): Promise<Project[]> => {
    const projectsRef = collection(db, collectionName)
    const q = query(projectsRef, orderBy("createdAt", "desc"))
    const snapshot = await getDocs(q)

    return snapshot.docs.map((doc) => parseProject(doc.id, doc.data()))
}
