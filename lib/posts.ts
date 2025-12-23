export type PostResponse = {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: Reactions;
  views: number;
  userId: number;
  image: string;
  imageAlt: string;
};

type Reactions = {
  likes: number;
  dislikes: number;
};

export type DummyJsonResponse = {
  posts: PostResponse[];
  total: number;
  skip: number;
  limit: number;
};
