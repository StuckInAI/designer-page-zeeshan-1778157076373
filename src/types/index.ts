export type ButtonCategory = {
  id: string;
  name: string;
  description: string;
  icon: string;
  count: number;
};

export type ButtonComponent = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  tags: string[];
  code: {
    jsx: string;
    css: string;
  };
};

export type Comment = {
  id: string;
  componentId: string;
  author: string;
  text: string;
  timestamp: number;
};

export type ActiveTab = 'jsx' | 'css';
