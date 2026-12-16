import { Timestamp } from "firebase/firestore"
import { describe, expect, it } from "vitest"
import { parseProject } from "./parseProject"

const validProjectData = () => ({
    name: "Portfolio",
    description: "A personal portfolio",
    videoUrl: "https://example.com/preview.mp4",
    codeUrl: "https://github.com/example/portfolio",
    createdAt: Timestamp.fromDate(new Date("2025-01-15T12:00:00.000Z")),
    tags: ["React", " TypeScript "],
    type: "desktop",
})

describe("parseProject", () => {
    it("parses a valid Firestore project document", () => {
        const createdAt = validProjectData().createdAt.toDate()

        expect(parseProject("portfolio-id", validProjectData())).toEqual({
            id: "portfolio-id",
            name: "Portfolio",
            description: "A personal portfolio",
            videoUrl: "https://example.com/preview.mp4",
            codeUrl: "https://github.com/example/portfolio",
            createdAt,
            tags: ["React", "TypeScript"],
            type: "desktop",
        })
    })

    it("parses comma-separated tags and optional live URL", () => {
        const data = {
            ...validProjectData(),
            tags: "React, TypeScript",
            liveUrl: "https://example.com",
        }

        expect(parseProject("portfolio-id", data)).toMatchObject({
            tags: ["React", "TypeScript"],
            liveUrl: "https://example.com",
        })
    })

    it("defaults missing tags to an empty list", () => {
        expect(parseProject("portfolio-id", {
            ...validProjectData(),
            tags: undefined,
        }).tags).toEqual([])
    })

    it.each(["name", "description", "videoUrl", "codeUrl"])(
        "rejects an empty required string field: %s",
        field => {
            expect(() => parseProject("portfolio-id", {
                ...validProjectData(),
                [field]: " ",
            })).toThrow(`Invalid project document "portfolio-id": ${field}`)
        },
    )

    it.each([
        ["createdAt", { createdAt: "2025-01-15" }],
        ["tags", { tags: [1] }],
        ["type", { type: "website" }],
        ["liveUrl", { liveUrl: 42 }],
    ])("rejects an invalid %s field", (field, invalidField) => {
        expect(() => parseProject("portfolio-id", {
            ...validProjectData(),
            ...invalidField,
        })).toThrow(`Invalid project document "portfolio-id": ${field}`)
    })
})
