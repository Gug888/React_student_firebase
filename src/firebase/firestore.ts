import { addDoc, collection, deleteDoc, doc, getDocs,getDoc, query, where, orderBy } from "firebase/firestore";
import { Study } from "./type";
import { db } from "./firebase";

export const addData=async (data:Study)=>{
    const call=collection(db,'students')
    const datas=await addDoc(call,data)
    return datas
}
export const getAlldata=async()=>{
    const call=collection(db,'students')
    const arr=await getDocs(call)
    const set=arr.docs.map(el=>({...el.data(),id:el.id}))

    return set
}
export const deleteDataById=async(id:string)=>{
    const call=collection(db,'students')
    const ob=await deleteDoc(doc(call,id))
    return ob

}
export const getDataById=async(id:string)=>{
    const call=collection(db,'students')
    const obj=await getDoc(doc(call,id))

    return {...obj.data(),id:obj.id}
}

export const searchByName=async(name:string)=>{
    const call=collection(db,'students')
    const q=query(call,where('name','==',name))
    const arr=await getDocs(q)
    const set=arr.docs.map(el=>({...el.data(),id:el.id}))
    console.log(set);
    return set
}

