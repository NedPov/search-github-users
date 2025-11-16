import axios from "axios";
import type { IUserId } from "../_shared/types/userId.interface";
import { gitHubApi } from "../_constants/gitHubApi";

export const getDataUserId = async (id: number) => {
  const response = axios.get<IUserId>(`${gitHubApi.API_GITHUB_ID}/${id}`);
  const dataRes = (await response).data;
  return dataRes;
};
