export type Story = {
  id: string;
  user: {
    username: string;
    avatarUrl: string;
    isLive?: boolean;
  };
  imageUrl: string;
  viewed: boolean;
};

export type Comment = {
  id: string;
  author: {
    username: string;
  };
  message: string;
  createdAt: string;
};

export type Post = {
  id: string;
  author: {
    username: string;
    fullName: string;
    avatarUrl: string;
    isVerified?: boolean;
    location?: string;
  };
  imageUrl: string;
  likes: number;
  caption: string;
  saved?: boolean;
  createdAt: string;
  isLiked?: boolean;
  comments: Comment[];
  tags?: string[];
};

export type Suggestion = {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string;
  followedBy: string[];
};
