import * as api from "@/lib/api";
import {
  AdminUserResponseDto,
  StaffUserResponseDto,
  GuardianUserResponseDto,
  StudentUserResponseDto,
  SchoolResponseDto,
} from "@/lib/api";
import { useRouter } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";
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
  const [user, setUser] = useState<UserResponseDto | null>(null);
  const [school, setSchool] = useState<SchoolResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const access_token = localStorage.getItem("access_token");
      if (!access_token) {
        router.replace("/auth");
        setIsLoading(false);
        return;
      }

      try {
        const [userRes, schoolRes] = await Promise.all([
          api.users.usersControllerFindMeV1({
            auth: access_token,
          }),
          api.schools.schoolsControllerFindMySchoolV1({
            auth: access_token,
          }),
        ]);

        if (userRes.error) {
          console.error("Failed to load authenticated user:", userRes.error);
          toast.error("Unable to load your account", {
            description: userRes.error.message,
          });
          router.replace("/auth");
          return;
        }

        setUser(userRes.data);
        if (schoolRes.error) {
          console.error("Failed to load school:", schoolRes.error);
          toast.error("Unable to load school", {
            description: schoolRes.error.message,
          });
        } else {
          setSchool(schoolRes.data);
        }

        if (userRes.data.role === "school_admin") {
          router.push("/dashboard/admin");
        }
        if (userRes.data.role === "parent") {
          router.push("/dashboard/parent");
        }
        if (userRes.data.role === "student") {
          router.push("/dashboard/student");
        }
        if (userRes.data.role === "teacher") {
          router.push("/dashboard/staff");
        }
      } catch (error) {
        console.error("Failed to load authentication data:", error);
        toast.error("Unable to load your account data", {
          description:
            error instanceof Error ? error.message : "Please try again.",
        });
        router.replace("/");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [router]);

  return !isLoading ? (
    <AuthContext.Provider value={{ user, setUser, school, setSchool }}>
      {children}
    </AuthContext.Provider>
  ) : (
    <></>
  );
}
