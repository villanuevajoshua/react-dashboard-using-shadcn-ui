"use client";

import { Settings } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Logo from "@/assets/react.svg";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ModeToggle } from "@/components/mode-toggle";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const user = {
  firstname: "Joshua",
  lastname: "Villanueva",
  role: "Administrator",
};

const navigationItems = [
  { label: "Dashboard", to: "/" },
  { label: "Students", to: "/students" },
  { label: "Settings", to: "/settings" },
];

const NavBar: React.FC = () => {
  return (
    <Card className="w-auto shadow-lg py-4">
      <div className="container flex flex-wrap items-center gap-3">
        <Link to="/" className="flex min-w-0 items-center gap-3">
            <Avatar>
              <AvatarImage src={Logo} alt="" />
            </Avatar>
          <span className="hidden truncate font-semibold sm:block">Content Management System</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="order-3 flex w-full flex-wrap justify-center gap-1 border-t pt-2 md:order-none md:ml-auto md:w-auto md:border-0 md:pt-0"
        >
          {navigationItems.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground"
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <ModeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open account menu" className="rounded-full">
              <Avatar>
                <AvatarFallback>
                  {user.firstname[0]}
                  {user.lastname[0]}
                </AvatarFallback>
              </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel className="flex gap-2 items-center">
                <Avatar>
                  <AvatarFallback>JV</AvatarFallback>
                </Avatar>
                <div>
                  <p>
                    {user.firstname} {user.lastname}
                  </p>
                  <p className="text-slate-500">{user.role}</p>
                </div>
              </DropdownMenuLabel>

              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/settings">
                <Settings className="mr-2 h-4 w-4" />
                Settings
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </Card>
  );
};

export default NavBar;
