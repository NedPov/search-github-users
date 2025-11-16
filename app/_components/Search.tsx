import type { ChangeEvent } from "react"
import style from './Search.module.scss'

interface Props {
    value: string,
    valueDebounced: string,
    onChange: (e: ChangeEvent<HTMLInputElement>) => void,
    fn: (value: string) => void
}

export function Search({ value, valueDebounced, onChange, fn }: Props) {



    return (
        <>
            <label className={style.label}>

                <input type="text" placeholder="Search GitGub users" className={style.input} value={value} onChange={onChange} />
            </label>
            <button onClick={() => fn(valueDebounced)} className={style.button}>Search</button>
        </>
    )

}
