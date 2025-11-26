import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"

const OneClickButton = ({ children, style, submitted }: { children: React.ReactNode, style: string, submitted: boolean }) => {

  return (
    <Button type="submit" className={style} disabled={submitted}>
      {submitted ? (
        <Spinner size="large" />
      ) : (
        children
      )}
    </Button>
  )
}

export default OneClickButton
