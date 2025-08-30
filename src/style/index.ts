import styled from "styled-components";

export const MyTable=styled.table`
border-collapse:collapse;
background-color: #e1a717;
background-image: linear-gradient(62deg, #e1a717 0%, #FBAB7E 100%);
button{
    background-color: #FFFFFF;
    background-image: linear-gradient(180deg, #FFFFFF 0%, #ff7962 20%, #FF0000 100%);
    border-radius:10px;
    padding:6px;
    font-family:cursive;
}
th{
    border:1px solid black;
    padding:5px;
    font-family:gabriola;
    font-size:30px;
}
td{
    border:1px solid black;
    padding:5px;

}
`
export const MForm=styled.form`
display:flex;
flex-direction:column;
align-items:center;
row-gap:15px;
input{
    padding:15px;
    min-width:220px;
    border-radius:15px;
    background-color: #85FFBD;
    background-image: linear-gradient(90deg, #85FFBD 0%, #FFFB7D 100%);
    &:hover{
        background-color: #e1a717;
        background-image: linear-gradient(62deg, #e1a717 0%, #FBAB7E 100%);

    }
}
button{
    padding:10px;
    border-radius:10px;
    min-width:120px;
    background-color: #85FFBD;
    background-image: linear-gradient(90deg, #85FFBD 0%, #FFFB7D 100%);
    font-Size:20px;
    font-family:cursive;
    letter-spacing:2px;
}
`
export const MyInpit=styled.input`
padding:10px;
border-radius:10px;
background-color: #e1a717;
background-image: linear-gradient(62deg, #e1a717 0%, #FBAB7E 100%);
&:hover{
    background-color: #85FFBD;
    background-image: linear-gradient(90deg, #85FFBD 0%, #FFFB7D 100%);
}
`