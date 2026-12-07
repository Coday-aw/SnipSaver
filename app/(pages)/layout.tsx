import { SnippetsProvider } from "../components/context/SnippetContext";
import AppNav from "../components/Navagation/AppNav";
import { Toaster } from "react-hot-toast";

interface LayoutProps {
  children: React.ReactNode;
}

const layout = ({ children }: LayoutProps) => {
  return (
    <SnippetsProvider>
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "!bg-white dark:!bg-slate-800 !text-slate-800 dark:!text-slate-100 !border !border-slate-200 dark:!border-slate-700 !shadow-xl",
          duration: 3000,
        }}
      />
      <AppNav />
      <main className="max-w-screen-xl mx-auto px-4 py-8">
        {children}
      </main>
    </SnippetsProvider>
  );
};
export default layout;
