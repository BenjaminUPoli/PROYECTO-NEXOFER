import { Category } from "src/category/entities/category.entity";
import { Supplier } from "src/supplier/entities/supplier.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Product {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text', {
        unique: true
    })
    code:string;

    @Column('text')
    name:string;

    @Column('numeric', { precision: 12, scale: 2 })
    purchase_price:number

    @Column('numeric', { precision: 12, scale: 2 })
    sale_price:number

    @Column('int')
    current_stock:number

    @Column('int')
    minimum_stock:number

    @Column('text',{ nullable: true })
    description:string

    @ManyToOne(
        () => Category,
        category => category.products,
        { nullable: false }
    )
    @JoinColumn({
        name: 'category_id'
    })
    category: Category;

    @ManyToOne(
        () => Supplier,
        supplier => supplier.products,
        { nullable: false }
    )
    @JoinColumn({
        name: 'supplier_id'
    })
    supplier: Supplier;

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

}
