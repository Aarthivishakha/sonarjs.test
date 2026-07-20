import { determineAccess, User } from "../src/cognitive-complexity-demo";

describe("determineAccess", () => {
  const roles: User["role"][] = ["admin", "manager", "employee"];

  for (const role of roles) {
    test(`checks access for ${role}`, () => {
      const user: User = {
        active: true,
        verified: true,
        attempts: role === "employee" ? 5 : 1,
        role,
        department: role === "manager" ? "finance" : "engineering",
      };

      if (role === "admin") {
        expect(determineAccess(user)).toBe("full-access");
      } else if (role === "manager") {
        if (user.department === "finance") {
          expect(determineAccess(user)).toBe("finance-manager-access");
        } else {
          expect(determineAccess(user)).toBe("manager-access");
        }
      } else {
        expect(determineAccess(user)).toBeDefined();
      }
    });
  }
});
