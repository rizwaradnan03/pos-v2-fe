import { UseCourse } from '@/hooks/context/use-course'
import { jwtGetDecodedAccessToken } from '@/lib/jwt'
import { TReactNode } from '@/types/htmlType'
import { useEffect } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'

const SynchronizeCourseProvider = ({children}: {children: TReactNode}) => {
    const navigate = useNavigate()
    const {courseId} = useParams()

    const {selectedCourse} = UseCourse()

    useEffect(() => {
        if(courseId){
            if(courseId != selectedCourse?.id){
                const decoded = jwtGetDecodedAccessToken()
                if(decoded?.role == "STUDENT"){
                    navigate('/teacher/class')
                }else if(decoded?.role == "TEACHER"){
                    navigate('/teacher/class')
                }
                toast.error("Course Tidak Sesuai!")
            }
        }
    }, [navigate, courseId])

  return (
    <>
        {children}
    </>
  )
}

export default SynchronizeCourseProvider