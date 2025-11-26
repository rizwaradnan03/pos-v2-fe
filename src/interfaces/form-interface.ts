export interface IFAuth {
  email: string;
  password: string;
}

export interface IFAttendance {
  title: string;
  startedAt: Date;
  endedAt: Date;
  lessonId: string;
}

export interface IFSubmission {
  title: string;
  dueDate: Date;
  lessonId: string;
}

export interface IFSubmissionModule {
  files: string[];
}

export interface IFQuiz {
  title: string;
  startedAt: Date;
  endedAt: Date;
  lessonId: string;
}

export interface IFQuizQuestion {
  id?: string;
  quizId?: string;
  question: string;
}

export interface IFQuizAnswer {
  id?: string;
  answer: string;
  isRight: boolean;
  quizQuestionId: string;
}

export interface IFQuizModules {
  id?: string;
  files: string[];
  quizQuestionId: string;
}

export interface IFEssay{
  title: string;
  startedAt: Date;
  endedAt: Date;
  lessonId: string;
}

export interface IFEssayQuestion {
  id?: string;
  essayId: string;
  question: string;
}

export interface IFEssayQuestionModules {
  id?: string;
  files: string[];
  essayQuestionId: string;
}