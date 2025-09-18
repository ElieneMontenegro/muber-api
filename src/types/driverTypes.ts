export interface CreateDriver {
  name: string;
  email: string;
  license: string;
  rating?: number;
}

export interface UpdateDriver {
  name?: string;
  email?: string;
  license?: string;
  rating?: number;
}
