import { AppDataSource } from "../config/data-source";
import { Community } from "../entities/Community";
import { User } from "../entities/User";
import { Location } from "../entities/Location";
export const communityModule = AppDataSource.getRepository(Community);
export const userModule = AppDataSource.getRepository(User);
export const locationModule = AppDataSource.getRepository(Location);
