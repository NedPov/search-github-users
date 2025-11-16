'use client'

import Image from "next/image";
import Link from "next/link";
import { PAGES } from "../_config/pages.config";
import type { IData } from "../_shared/types/data.interface";
import React from 'react';
import style from './_style/Users.module.scss'

interface Props {
    data: IData | null
}
function Users({ data }: Props) {

    const users = data?.items;

    return (

        <div className={style.wrapper}>
            <div>
                {
                    data?.total_count ? (
                        <div className={style.dataCount}>
                            <div>Найденно результатов: {data.total_count}</div>
                            <div>Будет показано: {users?.length}</div>
                        </div>
                    ) : (
                        <div>Ничего не найденно -_-</div>
                    )
                }
            </div>
            <div className={style.wrapContent}>
                {users?.map(user => (
                    <div key={user.id} className={style.usersCard}>
                        <Image
                            src={user.avatar_url}
                            alt={user.login}
                            width={200}
                            height={200}
                            className="rounded-full p-2"
                            loading="eager"
                        />
                        <Link href={PAGES.PROFILE(user.id)}>Login: {user.login}</Link>
                        <div >
                            <span>Ссылка на GitHub:</span>
                            <p className="wrap-break-word"> {user.html_url}</p>
                        </div>


                    </div>
                ))}
            </div>

        </div>
    )
}

export default React.memo(Users)
