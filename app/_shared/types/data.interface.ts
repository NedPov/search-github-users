import type { IUser } from "./user.interface";

export interface IData {
  incomplete_results: boolean;
  items: IUser[];
  total_count: number;
}
