import { FetchFindManyCourseByStudentId, FetchFindManyCourseByTeacherId } from "@/api/course";
import { CourseContext } from "@/contexts/course-context";
import { ISCourse } from "@/interfaces/api/course-api-interface";
import { jwtGetDecodedAccessToken } from "@/lib/jwt";
import { storageSessionStorageGetItem, storageSessionStorageSetItem } from "@/lib/storage/session-storage";
import { UnSettedCourse } from "@/pages/global/un-setted-course";
import { TReactNode } from "@/types/htmlType";
import { useEffect, useState } from "react";

const CourseProvider = ({ children }: { children: TReactNode }) => {
  const [selectedCourse, setSelectedCourse] = useState<ISCourse | undefined>(
    undefined
  );
  const [courses, setCourses] = useState<ISCourse[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean | undefined>(undefined)

  const fetchData = async () => {
    try {
      const decodedToken = jwtGetDecodedAccessToken();

      const checkSelectedCourse =
        decodedToken?.role == "TEACHER"
          ? storageSessionStorageGetItem({ key: "selectedCourseTeacher" })
          : storageSessionStorageGetItem({ key: "selectedCourseStudent" })
        ;
      const checkCourse =
        decodedToken?.role == "TEACHER"
          ? storageSessionStorageGetItem({ key: "courseTeacher" })
          : storageSessionStorageGetItem({ key: "courseStudent" });

      if (!checkSelectedCourse || !checkCourse) {
        const fetch =
          decodedToken?.role == "TEACHER"
            ? await FetchFindManyCourseByTeacherId()
            : await FetchFindManyCourseByStudentId();

        setSelectedCourseHandler(fetch.data[0])
        setCourses(fetch.data)
        storageSessionStorageSetItem({ key: decodedToken?.role == "TEACHER" ? "selectedCourseTeacher" : "selectedCourseStudent", value: JSON.stringify(fetch.data[0]) })
        storageSessionStorageSetItem({ key: decodedToken?.role == "TEACHER" ? "courseTeacher" : "courseStudent", value: JSON.stringify(fetch.data) })
      } else {
        setSelectedCourseHandler(JSON.parse(checkSelectedCourse))
        setCourses(JSON.parse(checkCourse))
      }

      if (!fetch) {
        throw "Gagal mendapatkan data mata pelajaran!";
      }
    } catch (error: any) {

    } finally {
      setIsLoading(true)
    }
  };

  const setSelectedCourseHandler = (course: ISCourse) => {
    const decodedToken = jwtGetDecodedAccessToken();
    storageSessionStorageSetItem({ key: decodedToken?.role == "TEACHER" ? "selectedCourseTeacher" : "selectedCourseStudent", value: JSON.stringify(course) })
    setSelectedCourse(course)
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      {isLoading && (
        selectedCourse && courses ? (
          <CourseContext.Provider
            value={{ selectedCourse, setSelectedCourseHandler, courses, setCourses }}
          >
            {children}
          </CourseContext.Provider>
        ) : (
          jwtGetDecodedAccessToken().role === "STUDENT" ? (
            <UnSettedCourse />
          ) : children
        )
      )}
    </>
  );
};

export default CourseProvider;
