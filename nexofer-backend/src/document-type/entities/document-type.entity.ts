import { Client } from "src/client/entities/client.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class DocumentType {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @OneToMany(() => Client, (client) => client.documentTypeId)
    user: Client[];

    @Column({ unique: true })
    name: string;

    @Column({ unique: true })
    code: string;

    @Column('text',{ nullable: true})
    description: string;

    @Column('bool', {
      default: true,
    })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn()
    deletedAt: Date;
}
