import {
  Copy,
  Download,
  ExternalLink,
  Mail,
  MessagesSquare,
} from "lucide-react";

interface ReplyProps {
  text: string;
}
const Reply = ({ text }: ReplyProps) => {
  return (
    <div className="w-fit max-w-[90%] h-fit bg-white rounded-[3px] border border-[#12a9bcff] shadow-sm px-6 py-3 flex gap-3">
      <div>
        <MessagesSquare size={20} color="#0095a9ff" />
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-sm text-[#0095a9ff]">{text}</p>
        <div className="flex items-center gap-2 ml-auto">
          <button
            className="p-2 cursor-pointer duration-200 hover:bg-teal-100 rounded transition-colors"
            title="Copy">
            <Copy size={20} color="#00454FFF" />
          </button>
          <button
            className="p-2 cursor-pointer duration-200 hover:bg-teal-100 rounded transition-colors"
            title="External link">
            <ExternalLink size={20} color="#00454FFF" />
          </button>
          <button
            className="p-2 cursor-pointer duration-200 hover:bg-teal-100 rounded transition-colors"
            title="Download">
            <Download size={20} color="#00454FFF" />
          </button>
          <button
            className="p-2 cursor-pointer duration-200 hover:bg-teal-100 rounded transition-colors"
            title="Email">
            <Mail size={20} color="#00454FFF" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reply;
