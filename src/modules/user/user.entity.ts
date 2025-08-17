import { baseEntity } from "../../common/database/database.types";

export interface User extends baseEntity {
  name: string;
  email: string;
  phone: string;
  avatar?: string | undefined;
  password: string;
  isActive: boolean;
  EmailConfirmed: boolean;
  PhoneConfirmed: boolean;
  LastLogin?: Date | undefined;
  TwoFactorEnabled: boolean;
}
