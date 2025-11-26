import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { MessageCircle } from "lucide-react";
import { DiscussionForm } from "../form/global/discussion-form";

const DiscussionTrigger = ({ lessonId }: { lessonId: string }) => {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

  return (
    <Dialog
      open={isDialogOpen}
      onOpenChange={() => setIsDialogOpen(!isDialogOpen)}
    >
      <DialogTrigger>
        <Button
          size="icon"
          className="h-12 w-12 bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Diskusi Pertemuan</DialogTitle>
        <DialogDescription>
          Diskusi pertemuan dengan sesama & guru
        </DialogDescription>
        <DiscussionForm lessonId={lessonId} />
      </DialogContent>
    </Dialog>
  );
};

export default DiscussionTrigger;
