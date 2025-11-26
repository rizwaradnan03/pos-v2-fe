export interface manageCbtQuizStudentAnswerDto {
    id: string
    isSelected: boolean
    cbtQuizAnswerId: string
    cbtStudentSignId: string
    isBorrowed?: boolean
    answer?: string
}