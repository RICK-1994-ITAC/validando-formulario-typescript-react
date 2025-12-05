import React from "react";
import { InputC } from "./inputStyle";
import { Tinput } from "./types";

export const Input = ({placeholder,type, ...sprad}:Tinput)=>{
    return(
        <InputC placeholder={placeholder} type={type} {...sprad}/>
    )
}