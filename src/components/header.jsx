import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logout } from "@/db/apiAuth";
import useFetch from "@/hooks/use-fetch";
import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { LinkIcon, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { BarLoader } from "react-spinners";
import { Button } from "./ui/button";
import { UrlState } from "@/context";

const Header = () => {
  const { loading, fn: fnLogout } = useFetch(logout);
  const navigate = useNavigate();
  const { user } = UrlState();

  return (
    <>
      <nav className="pb-8 flex items-center justify-between">
        {/* Logo/Brand */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            className="h-9 w-auto"
            alt=""
          />
          <span className="text-lg font-semibold">LinkSwift</span>
        </Link>

        {/* Auth/User Profile/Button */}
        <div className="flex items-center gap-3">
          {!user ? (
            <Button
              variant="default"
              size="sm"
              className="rounded-lg"
              onClick={() => navigate("/auth")}
            >
              Log in
            </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Account menu"
                className="cursor-pointer w-10 h-10 rounded-full overflow-hidden border border-border shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition"
                asChild
              >
                <span>
                  <Avatar>
                    <AvatarFallback className="flex h-full w-full items-center justify-center bg-muted text-sm font-semibold">
                      {user?.user_metadata?.name
                        ? user.user_metadata.name
                            .split(" ")
                            .map(s => s[0])
                            .join("")
                            .toUpperCase()
                        : "U"}
                    </AvatarFallback>
                  </Avatar>
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="shadow-lg mt-2 min-w-[180px]">
                <DropdownMenuLabel className="font-bold">
                  {user?.user_metadata?.name}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/dashboard" className="flex items-center">
                    <LinkIcon className="mr-2 h-4 w-4" />
                    My Links
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    fnLogout().then(() => {
                      navigate("/");
                    });
                  }}
                  className="text-red-500 font-medium focus:bg-red-100/40"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </nav>
      {loading && (
        <div className="w-full px-0">
          <BarLoader className="mb-3" width={"100%"} color="#36d7b7" />
        </div>
      )}
    </>
  );
};

export default Header;
