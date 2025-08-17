import { UUID } from "crypto";
import { baseEntity } from "../database.types.js";
import { AsyncRepository } from "./Repository.types.js";

export class BaseRepository<T extends baseEntity>
  implements AsyncRepository<T>
{
  private entities: T[] = [];

  async findByIdAsync(id: UUID): Promise<T | null> {
    return this.entities.find((entity) => entity.id === id) || null;
  }

  async findAllAsync(): Promise<T[]> {
    return this.entities;
  }

  async createAsync(entity: T): Promise<T> {
    entity.id = crypto.randomUUID() as UUID;
    entity.createdAt = new Date();
    this.entities.push(entity);
    return entity;
  }

  async updateAsync(entity: T): Promise<T> {
    const index = this.entities.findIndex((e) => e.id === entity.id);
    if (index !== -1) {
      entity.updatedAt = new Date();
      this.entities[index] = entity;
      return entity;
    }
    throw new Error("Entity not found");
  }

  async deleteAsync(id: UUID): Promise<void> {
    this.entities = this.entities.filter((entity) => entity.id !== id);
  }
}
