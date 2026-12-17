"use client";

import * as api from "@/lib/api";
import {
  AdminUserResponseDto,
  StaffUserResponseDto,
  GuardianUserResponseDto,
  StudentUserResponseDto,
  SchoolResponseDto,
} from "@/lib/api";
import { dashboardPathForRole, roleCanAccessPath } from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "sonner";

export type UserResponseDto =
  | AdminUserResponseDto
  | StaffUserResponseDto
  | GuardianUserResponseDto
  | StudentUserResponseDto;

interface AuthContext {
  user: UserResponseDto | null;
  setUser: (user: UserResponseDto) => void;
  school: SchoolResponseDto | null;
  setSchool: (school: SchoolResponseDto) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContext | null>(null);

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthContext used outside o scope");
  return ctx;
};

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserResponseDto | null>(null);
  const [school, setSchool] = useState<SchoolResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const accessToken = localStorage.getItem("access_token");
      if (!accessToken) {
        router.replace("/login");
        if (active) setIsLoading(false);
        return;
      }

      try {
        const userRes = await api.users.usersControllerFindMeV1({
          auth: accessToken,
        });

        if (userRes.error) {
          console.error("Failed to load authenticated user:", userRes.error);
          toast.error("Unable to load your account", {
            description: userRes.error.message,
          });
          localStorage.removeItem("access_token");
          router.replace("/login");
          return;
        }

        if (!active) return;
        setUser(userRes.data);
        try {
          const schoolRes = await api.schools.schoolsControllerFindMySchoolV1({
            auth: accessToken,
          });
          if (schoolRes.error) {
            console.error("Failed to load school:", schoolRes.error);
            toast.error("Unable to load school", {
              description: schoolRes.error.message,
            });
          } else if (active) {
            setSchool(schoolRes.data);
          }
        } catch (error) {
          console.error("Failed to load school:", error);
          toast.error("Unable to load school", {
            description:
              error instanceof Error ? error.message : "Please try again.",
          });
        }

        if (!roleCanAccessPath(userRes.data.role, pathname)) {
          router.replace(dashboardPathForRole(userRes.data.role));
        }
      } catch (error) {
        console.error("Failed to load authentication data:", error);
        toast.error("Unable to load your account data", {
          description:
            error instanceof Error ? error.message : "Please try again.",
        });
        localStorage.removeItem("access_token");
        router.replace("/login");
      } finally {
        if (active) setIsLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [pathname, router]);

  const signOut = useCallback(() => {
    localStorage.removeItem("access_token");
    setUser(null);
    setSchool(null);
    router.replace("/login");
  }, [router]);

  if (isLoading) {
    return (
      <main
        className="grid min-h-screen place-items-center text-sm text-muted-foreground"
        role="status"
      >
        Restoring your secure session...
      </main>
    );
  }

  if (!user || !roleCanAccessPath(user.role, pathname)) return null;

  return (
    <AuthContext.Provider value={{ user, setUser, school, setSchool, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
