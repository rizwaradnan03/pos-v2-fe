export interface createEssayDto {
    title: string;
    description: string
    startedAt: string
    endedAt: string
    lessonId: string;
    isAiCheck: boolean
    isRepeatable: boolean
}

export interface updateEssayDto {
    title: string;
    description: string
    startedAt: string
    endedAt: string
    lessonId: string;
    isAiCheck: boolean
    isRepeatable: boolean
}