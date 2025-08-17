import { UUID } from "crypto";
import { baseEntity } from "../database.types.js";

export interface AsyncRepository<Type extends baseEntity> {
  findByIdAsync(id: UUID): Promise<Type | null>;
  findAllAsync(): Promise<Type[]>;
  createAsync(entity: Type): Promise<Type>;
  updateAsync(entity: Type): Promise<Type>;
  deleteAsync(id: UUID): Promise<void>;
}
