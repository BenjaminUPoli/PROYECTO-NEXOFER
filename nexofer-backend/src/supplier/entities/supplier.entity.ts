import { Product } from "src/products/entities/product.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity()
export class Supplier {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column('text',{ unique:true })
    nit:number;
    
    @Column('text')
    company_name:string;
    
    @Column('text')
    contact_name:string;

    @Column('text')
    email:string;
    
    @Column('text')
    telephone:number;
    
    @Column('text')
    addres:string;

    @Column('bool', {
    default: true,
    })
    isActive: boolean;

    @CreateDateColumn({ type: 'timestamptz' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updatedAt: Date;

    @DeleteDateColumn({ type: 'timestamptz', nullable: true })
    deletedAt: Date;

    @OneToMany(
        () => Product,
        product => product.supplier
    )
    products: Product[];
}
