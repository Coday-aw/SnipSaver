import Links from "./Links";
import { ActiveLinkProvider } from "../context/ActiveLinkContext";
import Logo from "./Logo";
import ModeToggle from "../ModeToggle";
import { UserButton } from "@clerk/nextjs";

function SideBar() {
  return (
    <ActiveLinkProvider>
      <div className="flex-col w-64 h-[calc(100vh-2rem)] sticky top-4 p-4 rounded-2xl hidden lg:flex overflow-y-auto border border-slate-200/60 dark:border-slate-700/30 bg-white/70 dark:bg-[#0f1623]/80 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:shadow-black/30">
        <Logo />
        <div className="mt-4 flex-1 overflow-y-auto">
          <Links />
        </div>
        <div className="mt-auto pt-4 border-t border-slate-200/60 dark:border-slate-700/30 flex justify-between items-center">
          <ModeToggle />
          <UserButton />
        </div>
      </div>
    </ActiveLinkProvider>
  );
}
export default SideBar;
