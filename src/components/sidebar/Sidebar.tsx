import type { FC } from "react";
import {
  Crown,
  FileText,
  History,
  Plus,
  Shield,
  SquareArrowOutUpRight,
} from "lucide-react";

import ChatItem from "./ChatItem";
import type { ChatItemType } from "../../types";

interface SidebarProps {
  chatItems: ChatItemType[];
}

const Sidebar: FC<SidebarProps> = ({ chatItems }) => {
  return (
    <>
      <aside className="hidden md:flex w-[218px] h-[540px] bg-white rounded-sm ring ring-[#171a1f1f] py-4 px-2 flex-col justify-between">
        <div className="space-y-3">
          <button className="w-full h-[38px] bg-white rounded-xs border border-[#8191c9ff] flex items-center justify-center gap-1 text-sm text-[#8191c9ff] cursor-pointer">
            <Plus size={12} />
            New Chat
          </button>
          <div className="flex items-center justify-center gap-2">
            <History size={20} color="#171a1fff" />
            <span className="text-xs text-[#171a1fff]">History</span>
          </div>
          <ul className="flex flex-col gap-3">
            {chatItems.map(chatItem => (
              <ChatItem key={chatItem.id} chatItem={chatItem} />
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <button className="w-full flex items-center gap-3">
            <Crown size={12} color="#171a1fff" />
            <span className="text-sm text-[#565e6cff]">Upgrade to Plus</span>
          </button>
          <button className="w-full flex items-center gap-3">
            <SquareArrowOutUpRight size={12} color="#171a1fff" />
            <span className="text-sm text-[#565e6cff]">Updates & FAQ</span>
          </button>
          <button className="w-full flex items-center gap-3">
            <FileText size={12} color="#171a1fff" />
            <span className="text-sm text-[#565e6cff]">
              Terms and Conditions
            </span>
          </button>
          <button className="w-full flex items-center gap-3">
            <Shield size={12} color="#171a1fff" />
            <span className="text-sm text-[#565e6cff]">
              Privacy Policy Page
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
