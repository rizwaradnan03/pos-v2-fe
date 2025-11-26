// export const UseFormEmailValidation = ({value}: {value: string}) => {
//     let isAddTagFound = false
//     let addTagCount = 0

//     const domainList = [
//         "com",
//         "org",
//         "net",
//         "edu",
//         "gov",
//         "co",
//         "io",
//         "ai",
//         "info",
//         "xyz",
//         "app",
//         "dev",
//         "blog",
//         "tech",
//         "shop",
//         "online",
//         "biz",
//         "me",
//         "us",
//         "uk",
//         "id",
//         "jp",
//         "au",
//         "sg",
//         "fr",
//         "de",
//         "cn",
//         "in",
//         "my"
//       ];

//     for(let i = 0;i < value.length;i++){
//         if(value[i] == "@"){
//             isAddTagFound = true
//             addTagCount++
//         }

//         if(addTagCount > 1){
//             return false
//         }
//     }
    
//     let revDomain = ""
//     for(let i = value.length - 1;i >= 0;i--){
//         if(value[i] != "."){
//             revDomain += value[i]
//         }else{
//             break
//         }
//     }

//     let domain = ""
//     for(let i = revDomain.length -1 ;i >= 0;i--){
//         domain += revDomain[i]
//     }

//     for(let i = 0;i < domainList.length;i++){
//         if(domain == domainList[i]){
//             return true
//         }
//     }
//     return false
// }