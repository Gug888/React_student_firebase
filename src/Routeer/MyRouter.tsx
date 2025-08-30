import { useRoutes } from "react-router-dom"
import { Show } from "../ShowStudent"
import { AddStudent } from "../AddStudent"

export const MyRouter=()=>{
    const router=useRoutes([
    {path:'/', element:<Show/>},
    {path:'addstudent', element:<AddStudent/>},
    {path:'*', element:<h1>404 page not found</h1>}

    ])
    return router
}