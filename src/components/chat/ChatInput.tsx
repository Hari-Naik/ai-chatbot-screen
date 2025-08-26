import { BadgeQuestionMark, SendHorizontal } from "lucide-react";
import { useContext } from "react";
import { QueryContext } from "../../context/QueryProvider";

const ChatInput = () => {
  const { query } = useContext(QueryContext);
  return (
    <div className="w-full h-[56px] bg-white rounded-[3px] border border-[#bcc1caff] shadow-sm px-6 py-3 flex items-center justify-between">
      <div className="w-[90%] flex items-center gap-3">
        <BadgeQuestionMark size={28} color="#0095a9ff" />
        <input
          type="text"
          placeholder={`Enter your ${query} query here...`}
          className="w-full outline-none text-base text-[#0095a9ff]"
        />
      </div>

      <button className="cursor-pointer">
        <SendHorizontal size={20} color="#0095A9FF" />
      </button>
    </div>
  );
};

export default ChatInput;
