import React, { FC,useMemo } from 'react'
import { useRouter } from 'next/navigation';
import {format} from "date-fns"
interface propType{
    documentId:string;
    title:string;
    status:"archived" | "private" | "public";
    themeColor:string|null;
    thumbnail:string|null;
    updateAt:string;
}

const ResumeItem: FC<propType>=({
    documentId,
    status,
    title,
    themeColor,
    thumbnail,
    updateAt
})=>{
    const router=useRouter();
    const docDate=useMemo(()=>{
        if(!updateAt) return null;
        const formattedDate=format()
    },[]);
    return <div>ResumeItem</div>
    
}
export default ResumeItem