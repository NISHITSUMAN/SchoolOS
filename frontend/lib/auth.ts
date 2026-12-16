import type { UserResponseDto } from "@/contexts/AuthProvider";

export function dashboardPathForRole(role: UserResponseDto["role"]) {
  switch (role) {
    case "school_admin":
    case "root_admin":
      return "/dashboard/admin";
    case "teacher":
      return "/dashboard/staff";
    case "student":
      return "/dashboard/student";
    case "parent":
      return "/parent";
  }
}

export function roleCanAccessPath(
  role: UserResponseDto["role"],
  pathname: string,
) {
  if (pathname.startsWith("/dashboard/admin")) {
    return role === "school_admin" || role === "root_admin";
  }
  if (pathname.startsWith("/dashboard/staff")) return role === "teacher";
  if (pathname.startsWith("/dashboard/student")) return role === "student";
  if (pathname.startsWith("/parent")) return role === "parent";
  return false;
}
