export type ProjectNode = {
  id: string;
  title: string;
  category: string;
  x: number;
  y: number;
  tech: string[];
  description: string;
  status: 'online' | 'encrypted';
};

export type LoreNode = {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'root' | 'branch';
  tags: string[];
};

export type SkillNode = {
  id: string;
  label: string;
  level: number;
  maxLevel: number;
  icon?: string;
  description?: string;
  commits?: string;
  children?: SkillNode[];
};
