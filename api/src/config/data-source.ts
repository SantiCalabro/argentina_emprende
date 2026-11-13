import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Community } from "../entities/Community";
import { Location } from "../entities/Location";
import { SnakeNamingStrategy } from "typeorm-naming-strategies";
import { Job } from "../entities/Job";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5434,
  username: "postgres",
  password: "postgres",
  database: "argentina_emprende",
  logging: false,
  entities: [User, Community, Location, Job],
  namingStrategy: new SnakeNamingStrategy(),
  subscribers: [],
  migrations: [],
  synchronize: true,
});
