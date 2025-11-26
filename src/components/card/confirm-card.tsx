import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const ConfirmCard = ({
  word,
  confirmFunction,
  isShow,
}: {
  word: string;
  confirmFunction: () => Promise<void>;
  isShow: boolean;
}) => {
  return (
    <>
      {isShow &&
        withReactContent(Swal).fire({
          title: word,
          preConfirm: async () => {
            await confirmFunction();
          },
        })}
    </>
  );
};

export default ConfirmCard;
