import { Entity, Column, PrimaryColumn, BeforeInsert } from "typeorm";

@Entity("users")
export class ManagerEntity {

  @PrimaryColumn()
  id: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: "varchar", nullable: true })
  fullName: string;

  @Column({ type: "bigint", unsigned: true })
phone: string

  @BeforeInsert()
  generateId() {
    this.id = "USR-" + Math.floor(Math.random() * 100000);
  }

}