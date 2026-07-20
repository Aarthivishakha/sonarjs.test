export interface User {
  active: boolean;
  role: "admin" | "manager" | "employee";
  attempts: number;
  verified: boolean;
  department?: string;
}

export function determineAccess(user: User | null): string {
  if (user) {
    if (user.active) {
      if (user.verified) {
        if (user.role === "admin") {
          return "full-access";
        } else if (user.role === "manager") {
          if (user.department === "finance") {
            return "finance-manager-access";
          }

          return "manager-access";
        } else {
          for (let attempt = 0; attempt < user.attempts; attempt++) {
            if (attempt > 3 && user.department) {
              return "restricted-access";
            }
          }
        }
      } else {
        return "verification-required";
      }
    } else {
      return "inactive-user";
    }
  }

  return "access-denied";
}
