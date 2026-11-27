import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  Relation,
  PrimaryGeneratedColumn,
  Index,
} from "typeorm";
import { Service } from "./Service";
import { Portfolio } from "./Portfolio";

@Entity({ name: "service_portfolios" })
@Index(["portfolio_id", "service_id"], { unique: true })
export class ServicePortfolio {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  service_id: string;

  @Column({ type: "uuid" })
  portfolio_id: string;

  @ManyToOne(() => Service, (service) => service.service_portfolio)
  @JoinColumn({ name: "service_id" })
  service: Relation<Service>;

  @ManyToOne(() => Portfolio, (portfolio) => portfolio.service_portfolios)
  @JoinColumn({ name: "portfolio_id" })
  portfolio: Relation<Portfolio>;
}
