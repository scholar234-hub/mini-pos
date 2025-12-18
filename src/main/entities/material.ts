import {
  BeforeInsert,
  Column,
  Entity,
  ManyToOne,
  PrimaryColumn,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { uuidv7 } from "uuidv7";

@Entity()
export class Material {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @Column({ type: "text" })
  name!: string;

  @Column({ type: "text", nullable: true })
  sku?: string;

  @Column({ type: "text" })
  unit!: string;

  @Column({type : 'real' , default : 0})
  currentStock!:number; 

  @ManyToOne(() => Material_Category, (category) => category.materials, { nullable: false})
  @JoinColumn({ name: "categoryId" })
  category!: Material_Category;

  @OneToMany(()=> DailyPrice , (price) => price.material, { cascade: true } )
  prices! : DailyPrice[];

  @BeforeInsert()
  setId(): void {
    if (!this.id) this.id = uuidv7();
  }
}

@Entity()
export class Material_Category {
  @PrimaryColumn("text")
  id!: string;

  @Column("text")
  name!: string;

  @Column( {type : 'text' , nullable : true})
  skuPrefix! :string;

  @Column({ type: "text", nullable: true })
  description?: string | null;

  @OneToMany(() => Material, (material) => material.category)
  materials!: Material[];

  @BeforeInsert()
  setId(): void {
    if (!this.id) this.id = uuidv7();
  }
}

@Entity()
export class DailyPrice {
  @PrimaryColumn('text')
  id!:string;

  @Column('text')
  materialId!: string;

  @Column('text')
  sellerType! : string;
  
  @Column({ type: "text", default: "MMK" })
  currency!: string;

  @Column({type : 'integer'})
  pricePerUnit!  : number;

  @Column({type : 'datetime', default : ()=> 'CURRENT_TIMESTAMP'})
  updatedAt!: Date;

  @ManyToOne(()=> Material , (material)=> material.prices, { onDelete: 'CASCADE' })
  @JoinColumn({name :  'materialId'})
  material!: Material;

  @BeforeInsert()
  setId(){
    if (!this.id) this.id = uuidv7()
  }
}
