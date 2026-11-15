import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  Relation,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { User } from "./User";
import { ServicePortfolio } from "./ServicePortfolio";
import { PortfolioImage } from "./PortfolioImage";

@Entity({ name: "portfolios" })
export class Portfolio {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  user_id: string;

  @Column({ type: "varchar" })
  title: string;

  @Column({ type: "text" })
  description: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.portfolio_items)
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @OneToMany(
    () => ServicePortfolio,
    (service_portfolio) => service_portfolio.portfolio,
  )
  service_portfolios: Relation<ServicePortfolio[]>;
  @OneToMany(
    () => PortfolioImage,
    (portfolio_images) => portfolio_images.portfolio,
  )
  portfolio_images: Relation<PortfolioImage[]>;
}
