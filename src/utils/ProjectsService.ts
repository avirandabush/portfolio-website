import { collection, getDocs, query, orderBy } from "firebase/firestore"
import { db } from "../utils/firebase"
import type { Project } from "../types/Project"
import { parseProject } from "./parseProject"

export const fetchProjects = async (collectionName: string): Promise<Project[]> => {
    const projectsRef = collection(db, collectionName)
    const q = query(projectsRef, orderBy("createdAt", "desc"))
    const snapshot = await getDocs(q)

    return snapshot.docs.map((doc) => parseProject(doc.id, doc.data()))
}
