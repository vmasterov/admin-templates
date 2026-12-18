export interface IArticle {
  id: number;
  title: string;
  content: string;
  categoryId: number;
  status: 'publish' | 'unpublish';
  tagsIds: number[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  authorId: number;
}

export interface IArticleDTO {
  id: number;
  title: string;
  category: string;
  status: 'publish' | 'unpublish';
  tags: string[];
  publishedAt: string;
  author: string;
}
