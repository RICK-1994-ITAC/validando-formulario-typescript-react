import react from "react";
import {Container,ContainerForm} from "./formStyle";
import { Input } from "../input/input";
import { Button } from "../button/button";
import {useForm} from "react-hook-form"
import type { Tdata } from "./types";
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

const schema = yup
.object({
    email: yup.string().email('digite um email válido').required('campo email é obrigatório'),
    senha:yup.string().required('senha inválida')
})


export const Form = ()=>{
    const {register,handleSubmit,formState:{errors}} = useForm<Tdata>({
        resolver: yupResolver(schema),
        mode: "onChange"
    }
    )

    const submit = (data:Tdata)=>console.log(data)
    return(
        <Container>
            <ContainerForm>
                <form onSubmit={handleSubmit(submit)}>
                    <h1>Login</h1>
                    <Input {...register('email')} type="text" placeholder ="email"/>
                    {errors.email? <p style={{fontSize: 20, marginBottom: 10, color: "red"}}>{errors.email.message}</p>:null}

                    <Input {...register('senha')} type='password' placeholder ="senha"/>
                    {errors.senha?<p style={{fontSize: 20, marginBottom: 10, color: "red"}}>{errors.senha.message}</p>:null}

                    <Button />
                </form>
                
            </ContainerForm>
        </Container>
    )
}