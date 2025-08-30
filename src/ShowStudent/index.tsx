import React, { useEffect, useState } from "react";
import { MyInpit, MyTable } from "../style";
import {deleteDataById, getAlldata, getDataById, searchByName} from "../firebase/firestore";
import { Study } from "../firebase/type";
import { getDocs } from "firebase/firestore";
export const Show:React.FC=React.memo(():JSX.Element=>{
    const [student,setStudent]=useState<any>([])
    useEffect(()=>{
        getAlldata().then(obj=>{
            setStudent([...obj])

        }).catch(console.warn)

    },[])


    return(<div>
        <MyInpit type="text" placeholder="...search" onChange={(e)=>{
            if(e.target.value.length){
                searchByName(e.target.value).then(res=>setStudent([...res]))
                
            }
            else{
                getAlldata().then(res=>{
                    setStudent(res)
                })
            }
        }}/>
   
        <MyTable>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Surname</th>
                    <th>rating</th>
                    <th>course</th>
                    <th>button</th>
                </tr>
            </thead>
            <tbody>
                {student.map((ele:Study)=>{
                    return(<tr key={ele.id}>
                        <td>{ele.name}</td>
                        <td>{ele.surname}</td>
                        <td>{ele.rating}</td>
                        <td>{ele.course}</td>
                        <td><button onClick={()=>deleteDataById(ele.id).then(()=>getAlldata().then(obj=>{
                            setStudent([...obj])
                        }).catch(console.warn))}>Delete</button></td>
                    </tr>)
                })}
            </tbody>
        </MyTable>
    </div>)
})