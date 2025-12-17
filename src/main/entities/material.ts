  import { BeforeInsert, Column, Entity, ManyToOne, PrimaryColumn, JoinColumn } from 'typeorm'
  import { uuidv7 } from 'uuidv7'
  import { Material_Category } from './material_category'

  @Entity()
  export class Material {
    @PrimaryColumn({ type: 'text' })
    id!: string

    @Column({ type: 'text' })
    name!: string

    @Column({ type: 'text', nullable: true })
    sku?: string

    @Column({ type: 'text' })
    unit!: string

    @Column({ type: 'integer', default: 0 })
    price!: number

    @Column({ type: 'text', default: 'MMK' })
    currency!: string

    @ManyToOne(() => Material_Category, (category) => category.materials, { nullable: false })
    @JoinColumn({ name: 'categoryId' })
    category!: Material_Category

    @BeforeInsert()
    setId(): void {
      if (!this.id) this.id = uuidv7()
    }
  }
