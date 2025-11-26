import DiscussionCard from "@/components/card/discussion-card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import UseDiscussion from "@/hooks/etc/use-discussion";
import { jwtGetDecodedAccessToken } from "@/lib/jwt";
import { Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

export const DiscussionForm = ({ lessonId }: { lessonId: string }) => {
    const [discussion, setDiscussion] = useState<string | undefined>(undefined);
    const endOfMessageRef = useRef<HTMLDivElement | null>(null);

    const { discussions, sendMessage, deleteMessage } = UseDiscussion({
        lessonId,
    });

    useEffect(() => {
        endOfMessageRef.current?.scrollIntoView({
            behavior: discussions.length > 50 ? "instant" : "smooth",
        });
    }, [discussions]);

    const onSubmit = async () => {
        try {
            sendMessage(discussion);
            setDiscussion("");
        } catch (error: any) {
            toast.error(error);
        }
    };

    return (
        <div>
            <div className="h-80 p-4 overflow-y-auto flex flex-col gap-2">
                {discussions.map((discuss, index) =>
                    discuss.isActive == true ? (
                        <DiscussionCard
                            discussion={discuss}
                            key={index}
                            isOwnMessage={
                                discuss.senderId == jwtGetDecodedAccessToken()?.id
                                    ? true
                                    : false
                            }
                            deleteMessage={deleteMessage}
                        />
                    ) : null
                )}

                <div ref={endOfMessageRef} />
            </div>
            <div className="flex flex-row gap-4">
                <div className="w-3/4">
                    <Textarea
                        onChange={(e) => setDiscussion(e.target.value)}
                        placeholder="Ketik sesuatu..."
                        value={discussion}
                    />
                </div>
                <div className="w-1/4">
                    <Button onClick={() => onSubmit()}>
                        <Send /> Kirim
                    </Button>
                </div>
            </div>
        </div>
    )
}
