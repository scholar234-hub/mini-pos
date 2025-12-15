import { BeforeInsert, Column, Entity, OneToMany, PrimaryColumn } from 'typeorm'
import { uuidv7 } from 'uuidv7'
import { Material } from './material'

@Entity()
export class Material_Category {
  @PrimaryColumn('text')
  id!: string

  @Column('text')
  name!: string

  @Column({ type: 'text', nullable: true })
  description?: string | null

  @BeforeInsert()
  setId(): void {
    if (!this.id) this.id = uuidv7()
  }

  @OneToMany(() => Material, (material) => material.category)
  materials!: Material[]
}
