'use client'
import { useParams } from "next/navigation"
import { UserCard } from "./UserCard"

import style from './_style/Profile.module.scss'

import { useEffect, useState } from "react"
import { getDataUserId } from "@/app/_services/getDataUserId"
import type { IUserId } from "@/app/_shared/types/userId.interface"

import Link from "next/link"
import { PAGES } from "@/app/_config/pages.config"
import { regExpParams } from "@/app/_utils/regExpParams"




export function Profile() {
    // получение id из параметров
    const params = useParams<{ id: string }>()
    // Проверка что если в url строке будет что-то кроме цифр
    const regParams = regExpParams(params.id)

    const [data, setData] = useState<IUserId | null>(null);


    // подгрузка данных об пользователе
    useEffect(() => {
        const id = params.id
        const fetch = async (id: string) => {
            if (regParams) return

            const data = await getDataUserId(+id)
            setData(data);
        }
        fetch(id)
    }, [params.id, regParams])



    return <div>
        <div className={style.button}>
            <Link href={PAGES.HOME} className={style.buttonLink}>Вернуться к поиску</Link>

        </div>
        {
            regParams ? (
                <div className={style.content}>Пользователь не найден, так как в url строке некорректные данные</div>
            ) : (
                <div className={style.content}>
                    {
                        data ? (

                            <UserCard user={data} />

                        ) : (
                            <div >Loading...</div>
                        )
                    }
                </div >
            )
        }



    </div>
}
