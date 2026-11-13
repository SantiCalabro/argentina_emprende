import { Entity, Column } from "typeorm";

@Entity({ name: "provider_profile_categories" })
export class ProviderProfileCategory {
  @Column({ type: "uuid" })
  provider_profile_id: string;

  @Column({ type: "uuid" })
  category_id: string;
}
