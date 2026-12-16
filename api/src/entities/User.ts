//api/src/entities/User.ts

import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  nom!: string;

  @Column({ type: "text" })
  prenom!: string;
}
