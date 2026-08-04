import { BlocksContent } from "@strapi/blocks-react-renderer";

export type Page = {
  id: number;
  title: string;
  slug: string;
  description: string;
  body: Block[];
};

export type Block = {
  __component: string;
  id: number;
};

export type Media = {
  url: string;
};

export type Card = {
  title: string;
  description: BlocksContent;
  media: Media;
  action: Action;
};

export type Action = {
  url: string;
  label: string;
};
