import { Entity, Column } from "typeorm";

@Entity({ name: "service_portfolio_items" })
export class ServicePortfolioItem {
  @Column({ type: "uuid" })
  service_id: string;

  @Column({ type: "uuid" })
  portfolio_item_id: string;
}
