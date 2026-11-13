import { Entity, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "favorite_services" })
export class FavoriteService {
  @Column({ type: "uuid" })
  user_id: string;

  @Column({ type: "uuid" })
  service_id: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;
}
