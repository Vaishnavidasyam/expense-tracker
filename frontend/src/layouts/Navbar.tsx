import React, { useState } from "react";
import { Search, Bell, Menu, Command } from "lucide-react";
import ThemeToggle from "../components/ui/ThemeToggle";
import Button from "../components/ui/Button";
import AddTransactionModal from "../components/modals/AddTransactionModal";
import { useAuth } from "../contexts/AuthContext";

interface NavbarProps {
  toggleMobileMenu: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleMobileMenu }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { user } = useAuth();

  return (
    <>
      <header className="sticky top-0 z-30 w-full h-20 bg-bg-primary/75 backdrop-blur-2xl border-b border-border/80 px-4 md:px-8">
        <div className="mx-auto h-full max-w-7xl flex items-center justify-between gap-4">
          {/* Left Side: Mobile Menu & Search */}
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 h-10 w-10 text-text-secondary hover:text-primary"
            >
              <Menu size={20} />
            </Button>

            <div className="hidden md:block w-full max-w-md">
              <div className="relative group">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-text-secondary group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="Search your finances..."
                  className="w-full pl-11 pr-16 py-2.5 bg-card/70 border border-border focus:border-primary/60 focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all focus:outline-none text-sm text-text-primary placeholder:text-text-secondary shadow-sm"
                />
                <span className="absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-lg border border-border bg-bg-secondary px-2 py-1 text-[10px] font-black text-text-secondary lg:flex">
                  <Command size={10} /> K
                </span>
              </div>
            </div>
          </div>

          {/* Right Side: Actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            <button
              className="p-2.5 rounded-2xl text-text-secondary hover:text-primary hover:bg-bg-secondary transition-all relative"
              aria-label="View notifications"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-surface" />
            </button>

            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 p-1.5 px-4 h-11 shadow-sm">
              <div className="hidden text-left xl:block">
                <p className="max-w-28 truncate text-xs font-black text-text-primary">
                  {user?.name || "SpendWise User"}
                </p>
                <p className="text-[10px] font-bold text-text-secondary">
                  Premium account
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <AddTransactionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </>
  );
};

export default Navbar;
