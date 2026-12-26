export type Profile = {
  id: string;
  username: string;
  display_name: string;
  bio: string;
  avatar_url: string;
  created_at: string;
};

export type Collection = {
  id: string;
  owner_id: string;
  name: string;
  description: string;
  is_public: boolean;
  created_at: string;
};

export type Piece = {
  id: string;
  owner_id: string;
  collection_id: string | null;
  title: string;
  note: string;
  image_path: string;
  category: string;
  mood: string;
  tags: string[];
  location: string;
  is_public: boolean;
  file_size: number | null;
  created_at: string;
};

export type PieceWithDetails = Piece & {
  image_url: string;
  owner_name: string;
  owner_username: string;
  like_count: number;
};