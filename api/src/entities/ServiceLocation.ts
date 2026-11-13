import { Entity, Column } from "typeorm";

@Entity({ name: "service_localition" })
export class ServiceLocation {
  @Column({ type: "uuid" })
  service_id: string;
  @Column({ type: "uuid" })
  location_id: string;
}
