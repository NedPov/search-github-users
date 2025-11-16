'use client'
import { useEffect, useState } from "react";
import { Search } from "../_components/Search";
import style from './_style/Page.module.scss'
import Users from "./Users";

import axios, { AxiosError } from "axios";

import type { IData } from "../_shared/types/data.interface";
import { gitHubApi } from "../_constants/gitHubApi";
import { useDebounce } from "../_hooks/useDebounce";




export default function Home() {
  // получениe из local storage 
  useEffect(() => {
    const usersLocal = localStorage.getItem("users");
    const users: IData | null = usersLocal ? JSON.parse(usersLocal) : null;
    setData(users)
  }, [])


  // стейт для input
  const [value, setValue] = useState('');
  // debounced
  const valueDebounced = useDebounce(value, 500)

  // стейт для отрисовки пользователей, по умолчанию из local тянем
  const [data, setData] = useState<IData | null>(null)

  // стейты для загрузки и ошибки
  const [error, setError] = useState<string | undefined>('');
  const [loading, setLoading] = useState(false);


  // f для получения списка пользователей, по нажатию 
  const getData = async (valueDebounced: string) => {

    if (!valueDebounced) return
    const value = valueDebounced.trim()

    try {
      // Запустили загрузку
      setLoading(true)
      setError('')
      const response = await axios.get<IData>(`${gitHubApi.API_GitHubSearchParam}=${value}`);
      // обработали ошибку
      if (response.status !== 200) {
        throw new Error('Network response was not ok')
      }
      // получаем данные
      const dataRes = response.data
      setData(dataRes);
      localStorage.setItem('users', JSON.stringify(dataRes))
      // убераем загрузку
      setLoading(false)


    } catch (error) {
      setError((error as AxiosError<{ documentation_url: string, message: string }>).response?.data?.message)
      setLoading(false)
    }

  };






  return (
    <div className={style.wrapper}>

      <div className={style.wrapSearch}>
        <Search value={value} onChange={(e) => setValue(e.target.value)} fn={getData} valueDebounced={valueDebounced} />
      </div>

      {
        error ? (
          <div className={style.wrapError}>
            <div>Error: {error}</div>
            <div>Подождите перед повторным запросом</div>
          </div>
        ) : (
          <div className={style.content}>
            {
              loading ? (
                <div>Loading...</div>
              ) : (

                data ? (
                  <Users data={data} />
                ) : (
                  <div>Начните поиск</div>
                )

              )
            }
          </div >
        )
      }



    </div >

  );
}


