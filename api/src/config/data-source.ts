import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Community } from "../entities/Community";
import { Location } from "../entities/Location";
import { SnakeNamingStrategy } from "typeorm-naming-strategies";
import { Job } from "../entities/Job";
import { Application } from "../entities/Application";
import { Category } from "../entities/Category";
import { FavoriteJob } from "../entities/FavoriteJob";
import { FavoriteService } from "../entities/FavoriteService";
import { JobImage } from "../entities/JobImage";
import { Portfolio } from "../entities/Portfolio";
import { PortfolioImage } from "../entities/PortfolioImage";
import { ProviderProfile } from "../entities/ProviderProfile";
import { Review } from "../entities/Review";
import { Service } from "../entities/Service";
import { ServicePortfolio } from "../entities/ServicePortfolio";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5434,
  username: "postgres",
  password: "postgres",
  database: "argentina_emprende",
  logging: false,
  entities: [
    User,
    Community,
    Location,
    Job,
    Application,
    Category,
    FavoriteJob,
    FavoriteService,
    Job,
    JobImage,
    Portfolio,
    PortfolioImage,
    ProviderProfile,
    Review,
    Service,
    ServicePortfolio,
  ],
  namingStrategy: new SnakeNamingStrategy(),
  subscribers: [],
  migrations: [],
  synchronize: true,
});
