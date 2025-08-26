import Chat from "../components/chat/Chat";
import Header from "../components/header/Header";
import Sidebar from "../components/sidebar/Sidebar";

const CHAT_ITEMS = [
  {
    id: "1",
    title: "What is marketing",
  },
  {
    id: "2",
    title: "Give me a list of marketing agencies near me in 5 km",
  },
];
const Home = () => {
  return (
    <div>
      <Header />
      <main className="flex gap-3 pt-10 px-3 md:px-6">
        <Sidebar chatItems={CHAT_ITEMS} />
        <Chat />
      </main>
    </div>
  );
};

export default Home;
