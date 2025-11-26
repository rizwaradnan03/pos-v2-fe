import { errorApiFunction } from "@/lib/error";
import { ApiManager } from "./api-manager";
import { CreateStudentIntroductionStudentDto, CreateStudentIntroductionTeacherDto } from "@/interfaces/dto/introduction.dto";
import { SignUpUserSchemaType } from "@/interfaces/dto/user.dto";

export const FindManyActiveUserByRole = async ({
  role,
}: {
  role: "TEACHER" | "STUDENT";
}) => {
  try {
    const fetch = await ApiManager(`/user/find-many-active-by-role/${role}`);

    return fetch.data;
  } catch (error) {
    errorApiFunction({ error: error });
  }
};

export const FetcFindManyGraduatedStudentByNameOrUsername = async ({name}: {name: string}) => {
  try {
    const fetch = await ApiManager(`/user/find-many-graduated-student`, {
      method: "POST",
      data: {
        name: name
      }
    });

    return fetch.data;
  } catch (error) {
    errorApiFunction({ error: error });
  }
}

export const FetchFindOneUserById = async ({id}: {id: string}) => {
  try {
    const fetch = await ApiManager(`/user/${id}`);

    return fetch.data;
  } catch (error) {
    errorApiFunction({ error: error });
  }
};

export const FetchMyAccount = async () => {
  try {
    const fetch = await ApiManager(`/user/find-my-account`);

    return fetch.data;
  } catch (error) {
    errorApiFunction({ error: error });
  }
};

export const CreateStudentIntroduction = async ({
  data,
}: {
  data: CreateStudentIntroductionStudentDto[];
}) => {
  try {
    const create = await ApiManager(`/user/introduction-student`, {
      method: "POST",
      data: data,
    });

    return create.data;
  } catch (error) {
    errorApiFunction({ error: error });
  }
};

export const CreateTeacherIntroduction = async ({
  data,
}: {
  data: CreateStudentIntroductionTeacherDto[];
}) => {
  try {
    const create = await ApiManager(`/user/introduction-teacher`, {
      method: "POST",
      data: data,
    });

    return create.data;
  } catch (error) {
    errorApiFunction({ error: error });
  }
};

export const SignUpUser = async ({data}: {data: SignUpUserSchemaType}) => {
  try {
    const create = await ApiManager(`/user`, {
      method: "POST",
      data: data
    })

    return create.data
  } catch (error) {
    errorApiFunction({error: error})
  }
}