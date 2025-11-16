
import type { IUserId } from "@/app/_shared/types/userId.interface";
import Image from "next/image";

import style from './_style/userCard.module.scss'
import { formattedDate } from "@/app/_utils/formattedDate";


interface Props {
    user: IUserId
}

export function UserCard({ user }: Props) {
    // Работа с форматом даты
    const { formattedDateC, formattedDateU } = formattedDate(user.created_at, user.updated_at)

    return (

        <div className={style.wrapper}>
            <Image
                src={user.avatar_url}
                alt={user.login}
                width={350}
                height={350}
                className="rounded-full p-2"
                loading="eager"
            />

            <div className={style.userDescription}>
                {
                    user.name ? (
                        <div>Имя: {user.name}</div>
                    ) : (
                        <div>Логин: {user.login}</div>
                    )
                }

                <div>Email: {
                    user.email ? (
                        user.email
                    ) : (
                        'нет данных'
                    )
                }</div>

                <div>Подписчики: {user.followers}</div>
                <div>Подписки: {user.following}</div>
                <div>Дата создания: {formattedDateC}</div>
                <div>Последние правки: {formattedDateU}</div>
                <div className="wrap-break-word">Ссылка на GitHub: {user.html_url}</div>

                <div>Локация: {
                    user.location ? (
                        user.location
                    ) : (
                        'нет данных'
                    )
                }</div>

                <div>Публичных репозиториев: {user.public_repos}</div>

                <div>Имя в X: {
                    user.twitter_username ? (
                        user.twitter_username
                    ) : (
                        'нет данных'
                    )
                }</div>
            </div>

        </div>
    )
}
