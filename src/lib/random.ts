export const randomInt = ({data}: {data: any[]}) => {
    return Math.floor(Math.random() * data.length)
}