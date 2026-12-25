export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
};
export type Student = {
  id: string;
  name: string;
  grade: number;
  owner: string;
};
export type User = {
  id: string;
  email: string;
  hash: string;
  verified: boolean;
  name: string;
  role: string;
  session: string;
  expiry: number;
  code: string;
  until: number;
  purpose: string;
  image: string;
  blocked: boolean;
};
export type Order = {
  id: string;
  owner: string;
  total: number;
  status: string;
  items: string;
};
export type Records = {
  Product: Product;
  Student: Student;
  User: User;
  Order: Order;
  Contact: { id: string; email: string; message: string };
};
