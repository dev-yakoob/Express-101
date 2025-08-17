import { UUID } from "crypto";

export interface baseEntity {
  id: UUID;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt?: Date;
}
