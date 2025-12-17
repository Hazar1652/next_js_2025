import React from 'react'
import {Metadata} from "next";


export const metadata: Metadata = {
    title: ' metadata'
}
type Props = { children: React.ReactNode }
const Create_car = ({children}: Props) => {
    return (
        <div>
            {children}
        </div>
    )
}
export default Create_car ;