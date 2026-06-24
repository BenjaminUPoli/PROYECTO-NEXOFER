import { DocumentType } from "src/document-type/entities/document-type.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Client {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column({ type: 'uuid' })
    documentTypeId: string;
    @ManyToOne(() => DocumentType)
    @JoinColumn({ name: 'documentTypeId' })
    documentType: DocumentType;

    @Column('text',{ unique:true })
    documentNumber: number;

    @Column('text')
    firstName: string;

    @Column('text')
    lastName: string;

    @Column('text')
    email: string;

    @Column('text')
    telephone: number;

    @Column('text')
    addres: string;  

    @Column('bool', {
    default: true,
    })
    isActive: boolean;

    @CreateDateColumn({ type: 'timestamptz' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updatedAt: Date;

    @UpdateDateColumn({ type: 'timestamptz', nullable: true })
    deletedAt: Date;
}
