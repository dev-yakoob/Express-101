import { UUID } from "crypto";
import { BaseRepository } from "../../common/database/Repositories/Repository.Base";
import { User } from "./user.entity";

export class userRepository extends BaseRepository<User> {}
