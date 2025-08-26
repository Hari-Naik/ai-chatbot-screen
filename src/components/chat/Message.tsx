import { BadgeQuestionMark } from "lucide-react";

interface MessageProps {
  text: string;
}

const Message = ({ text }: MessageProps) => {
  return (
    <div className="max-w-[90%] w-fit h-fit min-h-[61px] px-6 bg-[#12a9bcff] rounded-[3px] shadow-sm flex items-center justify-center gap-2 ml-auto">
      <p className="text-base text-white">{text}</p>

      <div>
        <BadgeQuestionMark size={20} color="#fff" />
      </div>
    </div>
  );
};

export default Message;
