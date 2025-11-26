import pdf from "../assets/images/icon/pdf.png"
import docx from "../assets/images/icon/word.png"
import excel from "../assets/images/icon/excel.png"
import video from "../assets/images/icon/video.png"
import zip from "../assets/images/icon/zip.png"

const ImageIcon = ({type}: {type: string | undefined}) => {
  return (
    <>
        <img src={type == "docx" ? docx : type == "pdf" ? pdf : (type == "xls" || type == "xlsx")  ? excel : type == "mp4" ? video : type == "zip" ? zip : undefined} />
    </>
  )
}

export default ImageIcon
