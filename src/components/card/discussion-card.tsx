import { ISDiscussion } from '@/interfaces/api/discussion-api-interface';
import { dateFormattedDateWithTime } from '@/lib/date';
import { Trash, UserCircle } from 'lucide-react';

const DiscussionCard = ({
  discussion,
  isOwnMessage,
  deleteMessage,
}: {
  discussion: ISDiscussion;
  isOwnMessage: boolean;
  deleteMessage: (id: string) => void;
}) => {
  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`
          relative
          flex items-start gap-4 p-4
          ${isOwnMessage
            ? 'bg-blue-100 rounded-bl-xl rounded-tr-xl rounded-tl-xl'
            : 'bg-white rounded-br-xl rounded-tl-xl rounded-tr-xl'}
          hover:bg-gray-50 transition shadow-sm border border-gray-200
          max-w-xl
          ${isOwnMessage ? 'ml-auto' : 'mr-auto'}
        `}
      >
        {isOwnMessage && (
          <button
            onClick={() => deleteMessage(discussion.id)}
            className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition"
            title="Hapus pesan"
          >
            <Trash className="w-4 h-4" />
          </button>
        )}

        {!isOwnMessage && (
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 border">
            <UserCircle className="w-8 h-8" />
          </div>
        )}

        <div className="flex-1">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-gray-800">
              {isOwnMessage ? 'Saya' : discussion.Sender.PersonalInformation?.name}
            </h4>
            <span className="text-xs text-gray-500">
              {dateFormattedDateWithTime({ dateValue: discussion.updatedAt })}
            </span>
          </div>
          <p className="text-sm text-gray-700 mt-1">{discussion.text}</p>
        </div>
      </div>
    </div>
  );
};

export default DiscussionCard;
