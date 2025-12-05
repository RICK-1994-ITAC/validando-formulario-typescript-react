import react from "react";
import styled from "styled-components";

export const Container = styled.div`
    width: 100vw;
    height: 100vh;
    background: purple;
    display: flex;
    align-items: center;
    justify-content: center;
`
export const ContainerForm = styled.div `
    width: 30%;
    height: 40%;
    background: white;
    border-radius: 20px;
    display: flex;
    justify-content: center;
    align-items: center;

    @media(max-width: 769px){
        width: 50%;
        height: 60%;
    }

    @media(max-width: 426px){
        width: 90%;
    }

    form{
        display: flex;
        flex-direction: column;
        width: 90%;
        height: 100%;
        justify-content: center;
        align-items: center;


        h1{
            align-self: flex-start;
            padding-left :3rem;
            padding-bottom: 2rem;
            color: purple;
            font-family: Arial, Helvetica, sans-serif;
        }

        input{
            margin-bottom: 1rem;
        }

    }

    
`