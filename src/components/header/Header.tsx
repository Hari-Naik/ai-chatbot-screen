import Profile from "./Profile";
import Department from "./Department";

const Header = () => {
  return (
    <header className="sticky top-0 left-0 z-5 w-full h-[62px] bg-[#0095a9ff] flex items-center justify-between px-3">
      {/* logo */}
      <div className="w-[170px] sm:w-[241px] h-[50px] bg-[#ebfdffff] border rounded-sm border-[#1d2128ff]">
        <img src="logo2.png" alt="Aiworksquad logo" className="w-full h-full" />
      </div>

      {/* header right */}
      <div className="flex items-center gap-3">
        <Department />
        {/* profile */}
        <Profile />
      </div>
    </header>
  );
};

export default Header;
