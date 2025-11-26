export interface createQuizDto {
  title: string;
  description: string
  lessonId: string;
  startedAt: string;
  endedAt: string;
}

export interface updateQuizDto {
  title: string;
  lessonId: string;
  description: string;
  startedAt: string;
  endedAt: string;
}