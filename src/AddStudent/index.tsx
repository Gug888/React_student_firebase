import React from "react";
import { useForm } from "react-hook-form";
import { Study } from "../firebase/type";
import { addData } from "../firebase/firestore";
import { MForm} from "../style";

export const AddStudent:React.FC=React.memo(():JSX.Element=>{
    const {register,reset,handleSubmit,formState:{errors}}=useForm<Study>()
    const save=(data:Study):void=>{
        addData(data).then(()=>reset()).catch(console.warn)
    }
    return(<div>
        <MForm onSubmit={handleSubmit(save)}>

            <input type="text" placeholder="enter student name" {...register('name',{required:'enter name',pattern:{
                value:/^[A-zZ-a]+$/,
                message:'name must be text'
            }})}/>
            {errors.name&&<small style={{color:'red'}}>{errors.name?.message}</small>}
            <input type="text" placeholder="enter student surname" {...register('surname',{required:'enter surname',pattern:{
                value:/^[A-zZ-a]+$/,
                message:'surname must be text'
            }})}/>
            {errors.surname&&<small style={{color:'red'}}>{errors.surname?.message}</small>}

            <input type="text" placeholder="enter student rating" {...register('rating',{required:'enter rating',pattern:{
                value:/^[0-9]+$/,
                message:'rating must be number'
            },
            maxLength:{
                value:2,
                message:'cant be more than 99'
            }})}/>
            {errors.rating&&<small style={{color:'red'}}>{errors.rating?.message}</small>}

            <input type="text" placeholder="enter student course" {...register('course',{required:'enter course',pattern:{
                value:/^[1-5]+$/,
                message:'course must be number and be small than 5'
            },
            maxLength:{
                value:1,
                message:'number must be 1-5'
            }})}/>
            {errors.course&&<small style={{color:'red'}}>{errors.course?.message}</small>}

            <button >Save </button>
        </MForm>
    </div>)
})