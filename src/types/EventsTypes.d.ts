export interface EventsTypes {
  id: number;
  img: string;
  title: string;
  description: string;
  url: string;
}
export interface EventsImageTypes {
  id: number;
  img: string;
}

export interface DiscoverTypes extends EventsTypes {
  price: number;
  size: number;
  sizeIcon: string;
  person: number;
  personIcon: string;
  product: string;
  productIcon;
}
