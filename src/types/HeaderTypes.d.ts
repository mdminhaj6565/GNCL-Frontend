export interface NavbarItem {
  id: number;
  name: string;
  url?: string;
  children?: NavbarChild[];
}

export interface NavbarChild {
  id: number;
  name: string;
  url?: string;
}
