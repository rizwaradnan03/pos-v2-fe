export const stringGetUsername = ({name, nis}: {name: string, nis: string}) => {
    let stringified = ""

    let i = 0
    while(name[i] != " " && i < name.length){
        stringified += name[i]
        i++
    }

    for(let j = nis.length - 4; j < nis.length;j++){
        stringified += nis[j]
    }

    return stringified.toLowerCase()
}

export const stringGetPassword = ({name}: {name: string}) => {
    let stringified = ""

    let i = 0
    while(name[i] != " " && i < name.length){
        stringified += name[i]
        i++
    }

    stringified += "123#"
    return stringified.toLowerCase()
}

export const stringGetRandomUsername = ({name}: {name: string}) => {
    let stringified = ""

    let i = 0
    while(name[i] != " " && i < name.length){
        stringified += name[i]
        i++
    }

    for(let j = 0;j < 6;j++){
        stringified += Math.floor(Math.random() * 10)
    }

    return stringified.toLowerCase()
}

export const stringGetFileNameWithoutExtension = ({fileName}: {fileName: string}) => {
    let res = ""

    for(let i = 0;i < fileName.length;i++){
        if(fileName[i] != "."){
            res += fileName[i]
        }else{
            let shouldStop = true

            for(let j = i + 1;j < fileName.length;j++){
                if(fileName[j] == "."){
                    shouldStop = false
                }
            }

            if(shouldStop){
                break
            }else{
                res += fileName[i]
            }
        }

    }

    return res
}