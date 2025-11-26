import { QuizContext } from '@/contexts/quiz-context'
import { IPSQuizzes } from '@/interfaces/provider-state-interface'
import { TReactNode } from '@/types/htmlType'
import { useState } from 'react'

const QuizProvider = ({children}: {children: TReactNode}) => {
    const [quizzes, setQuizzes] = useState<IPSQuizzes[] | undefined>(undefined)

    const pushQuiz = (data: IPSQuizzes) => {
        let isFound = false
        if(!quizzes){
            return
        }

        for(let i = 0;i < quizzes.length;i++){
            for(let j = 0;j < quizzes[i].quizQuestions.length;j++){
                for(let p = 0;p < data.quizQuestions.length;p++){
                    if(quizzes[i].quizQuestions[j].id == data.quizQuestions[p].id){
                        isFound = true
                        break
                    }
                }
            }
        }

        if(isFound){
            return
        }

        setQuizzes((prevValue) => prevValue ? [...prevValue, data] : [data]);
    }

  return (
    <QuizContext.Provider value={{pushQuiz}}>
        {children}
    </QuizContext.Provider>
  )
}

export default QuizProvider