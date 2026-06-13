import { UserProfilePrototype } from "./UserProfilePrototype";

type Department = "finance" | "engineering" | "marketing";

type Permissions = {
  canEditUsers: boolean;
  canApproveBudget: boolean;
  canAccessInternalTools: boolean;
};

export class UserProfile implements UserProfilePrototype {
  constructor(
    public username: string,
    public department: Department,
    public permissions: Permissions
  ) {}

  clone(): UserProfilePrototype {
    return new UserProfile(this.username, this.department, {
      canEditUsers: this.permissions.canEditUsers,
      canApproveBudget: this.permissions.canApproveBudget,
      canAccessInternalTools: this.permissions.canAccessInternalTools,
    });
  }
}
