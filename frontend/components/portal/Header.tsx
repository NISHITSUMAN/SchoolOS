"use client";
"use client";

import { ChevronRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/contexts/AuthProvider";

export default function Header() {
  const { user, school } = useAuthContext();

  return (
    <div className="p-3 border-b w-full flex justify-between items-center text-xs">
      <div className="w-full flex justify-around items-center">
        <div className="w-full flex justify-between items-center ">
          <div className="flex items-center">
            <p>{school?.name ?? "SchoolOS"}</p>
            <ChevronRight />
            <p className="capitalize">{user?.role.replace("_", " ")}</p>
          </div>
          <div className="flex items-center">
            <Button variant="ghost" className="flex ml-5 border border-muted/40">
              <User size={13} />
              {user?.firstName} {user?.lastName}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
