import { IStatus } from "@/interfaces/status-interface"

export const status = ({data}: {data: IStatus}) => {
    let textReturn

    if(data.isActive == true){
        textReturn = data.active
    }else{
        textReturn = data.inActive
    }

    return {textReturn}
}