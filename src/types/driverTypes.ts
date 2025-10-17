export interface CreateDriver {
  name: string;
  email: string;
  password: string;
  license: string;
  rating?: number;
}

export interface UpdateDriver {
  name?: string;
  email?: string;
  license?: string;
  rating?: number;
}

export interface Driver {
  id: string;
  name: string;
  email: string;
  license: string;
  rating: number | null;
  createdAt: Date;
}
