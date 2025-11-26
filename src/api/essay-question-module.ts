import { IFEssayQuestionModules } from "@/interfaces/form-interface";
import { ApiManager } from "./api-manager";
import { errorApiFunction } from "@/lib/error";

export const CreateManyEssayQuestionModule = async ({
  essayQuestionModules,
}: {
  essayQuestionModules: IFEssayQuestionModules[];
}) => {
  try {
    const create = await ApiManager("/essay-question-module/create-many-using-base-64", {
      method: "POST",
      data: {data: essayQuestionModules},
    });

    return create.data;
  } catch (error) {
    errorApiFunction({ error: error });
  }
};
