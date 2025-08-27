import styled from "styled-components";

export const Container = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
    width: 6vw;
    
    border-radius: 10px;
    border: 1.96px solid rgba(255, 255, 255, 0.4);
    backdrop-filter: blur(6.53333px);
    background: ${props => props.theme === 'blue' ? 'rgba(71, 172, 255, 0.4)': 
        props.theme === 'green' ? 'rgba(71, 255, 83, 0.4)' : 
        props.theme === 'yellow' ? 'rgba(255, 206, 71, 0.4)' : 
        props.theme === 'red' ? 'rgba(255, 71, 71, 0.4)' : '000'};
    color: ${props => props.theme === 'blue' ? '#98D1FF': 
        props.theme === 'green' ? '#99FFB8' : 
        props.theme === 'yellow' ? '#FFE396' : 
        props.theme === 'red' ? '#FFBDBD' : '000'};

        @media(max-width: 700px){
        display: grid;
        grid-template-columns: 1fr 1fr;
        }
    
    
`


