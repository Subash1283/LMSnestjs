import { SetMetadata } from "@nestjs/common";
import { Role } from "src/module/user/role.enum";
export const Roles_Key ="roles";
export const Role1=(...roles:Role[])=>SetMetadata(Roles_Key,roles);