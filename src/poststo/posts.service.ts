import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { Post } from './entities/post.entity';

@Injectable()
export class PostsToService {
  constructor(
    @InjectRepository(Post) private postRepository: Repository<Post>,
  ) {}

  async create(createPostDto: CreatePostDto) {
    const slug = createPostDto.title
      .trim()
      .toLocaleLowerCase()
      .replaceAll(/\s+/g, '-');
    // const post = ;
    const post = new Post();
    post.slug = slug;
    post.title = createPostDto.title;
    post.content = createPostDto.contente;
    await this.postRepository.save(post);
    return post;
  }

  async findAll() {
    return await this.postRepository.find();
  }

  async findOne(id: string) {
    try {
      return await this.postRepository.findOneBy({ id });
    } catch (error) {
      throw new NotFoundException(error);
    }
  }
}
