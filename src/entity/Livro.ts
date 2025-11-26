import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "livros" })
export class Livro {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  titulo!: string;

  @Column()
  autor!: string;

  @Column({ unique: true })
  isbn!: string;

  @Column({ type: "integer", nullable: true })
  anoPublicacao?: number;

  @Column({ default: true })
  disponivel!: boolean;
}
