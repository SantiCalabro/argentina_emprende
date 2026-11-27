import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  Relation,
  JoinColumn,
} from "typeorm";
import { Portfolio } from "./Portfolio";

@Entity({ name: "portfolio_images" })
export class PortfolioImage {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  portfolio_item_id: string;

  @Column({ type: "varchar" })
  url: string;

  @Column({ type: "integer" })
  position: number;
  @ManyToOne(() => Portfolio, (portfolio) => portfolio.portfolio_images)
  @JoinColumn({ name: "portfolio_item_id" })
  portfolio: Relation<Portfolio>;
}
