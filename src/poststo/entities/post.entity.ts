import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn()
  id: string;
  @Column({
    type: 'varchar',
    unique: true,
  })
  slug: string;
  @Column({
    type: 'varchar',
  })
  title: string;
  @Column({
    type: 'varchar',
  })
  content: string;
}
