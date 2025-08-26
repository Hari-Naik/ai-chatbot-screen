import { Pencil } from "lucide-react";
import Message from "./Message";
import Reply from "./Reply";
import ChatInput from "./ChatInput";

const Chat = () => {
  return (
    <div className="relative w-full md:w-[75%] p-3 space-y-6">
      <div className="space-y-6 h-[68vh] overflow-hidden overflow-y-auto pb-10">
        <div className="h-[88px] bg-white border rounded-[3px] border-[#bcc1caff] shadow-sm px-6 py-3">
          <h1 className="text-base font-bold text-[#171a1fff]">
            Introduce yourself to AIWorkSquad
          </h1>
          <div className="flex items-center gap-3 mt-3">
            <p className="text-xs text-[#6e7787ff]">
              Im Harinaik. CEO of an IT startup company in India.
            </p>
            <Pencil size={15} color="#171a1fff" />
          </div>
        </div>
        <Message text="What is marketing?" />
        <Reply
          text=" Marketing refers to the process of promoting and selling products or
          services to customers. It invoives researching customer needs and
          wants,developing products and services that meet those needs,pricing
          products and sorvices appropriately.creating markoting materials to
          promote products and services,and distributing those materials through
          various channels to reach potential customers.The ultimate goal of
          marketing is to generate interest and increase sales for a business or
          organization."
        />
        <Message text="Give me a list of top 5 digital marketing agencies near me who offers services like social media marketing, content marketing and influencer marketing" />
        <Reply
          text="Here are the top 5 digital marketing agencies in Mumbai that provide social media, content, and influencer marketing services:

FoxyMoron – Creative + performance-driven full-service agency.

WATConsult – Strong in social media, content, video, and influencer campaigns.

Social Beat – Large agency, performance-focused with full-spectrum digital services.

SoCheers – End-to-end digital strategy with creative and influencer marketing.

DigiChefs – Boutique agency specializing in ROI-driven social, content, and influencer work."
        />
      </div>
      <ChatInput />
    </div>
  );
};

export default Chat;
