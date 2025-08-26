import { Edit3, MessageSquare, Trash2 } from "lucide-react";
import type { ChatItemType } from "../../types";

interface ChatItemProps {
  chatItem: ChatItemType;
}

const ChatItem = ({ chatItem }: ChatItemProps) => {
  return (
    <li className="relative group flex items-center gap-2 cursor-pointer">
      <MessageSquare size={12} color="#171a1fff" />
      <span className="text-xs text-[rgb(23,26,31)]">
        {chatItem.title.length <= 20
          ? chatItem.title
          : chatItem.title.slice(0, 21) + "..."}
      </span>
      <div className="flex items-center gap-3 ml-auto">
        <button className="cursor-pointer">
          <Edit3 size={12} color="#171a1fff" />
        </button>
        <button className="cursor-pointer">
          <Trash2 size={12} color="#171a1fff" />
        </button>
      </div>

      <div className="hidden group-hover:flex absolute top-full z-10 w-full h-fit bg-white rounded-sm border-[#1d2128ff] shadow-sm items-center justify-center p-2">
        <p className="text-xs text-[#171a1fff] text-center">{chatItem.title}</p>
      </div>
    </li>
  );
};

export default ChatItem;
