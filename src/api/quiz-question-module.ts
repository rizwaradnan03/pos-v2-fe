import { IFQuizModules } from "@/interfaces/form-interface";
import { ApiManager } from "./api-manager";
import { errorApiFunction } from "@/lib/error";

export const CreateManyQuizQuestionModule = async ({
  quizModules,
}: {
  quizModules: IFQuizModules[];
}) => {
  try {
    const create = await ApiManager("/quiz-question-module/create-many-using-base-64", {
      method: "POST",
      data: {data: quizModules},
    });

    return create.data;
  } catch (error) {
    errorApiFunction({ error: error });
  }
};
