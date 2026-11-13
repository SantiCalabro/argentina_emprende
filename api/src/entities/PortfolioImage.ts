import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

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
}
