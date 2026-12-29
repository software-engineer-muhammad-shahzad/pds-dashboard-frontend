export type ContentImage = {
  id: string;
  name: string;
  blob: Blob;
};

export type Content = {
  id: string;
  title: string;
  description: string;
  images: ContentImage[];
  createdAt: number;
  updatedAt: number;
};

export type ContentInput = Pick<Content, "title" | "description" | "images">;
