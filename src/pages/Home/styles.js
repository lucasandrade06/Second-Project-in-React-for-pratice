import styled from "styled-components";

export const Container = styled.div`
display: flex;
flex-direction: column;
gap: 30px;
align-itens: center;`

export const Header = styled.header`
    display: flex;
    justify-content: space-between;
    padding: 20px 100px;
    align-items: center;
    background-color: #FFCE47;
    margin-bottom: 20px;

    input {
    padding: 10px;
    border-radius: 20px;
    border: none;
}
`

export const Menu = styled.img`
width: 50px;
cursor: pointer;
border-radius: 10px;

&hover:{
    background: 
}
`

export const MainImage = styled.img`
    width: 75vw;
    margin: 10px 0;
    display: block;
    margin: 0 auto;
    border-radius: 16px;
`

export const ContainerCards = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 30px;
    width: 75vw;
    margin: 0 auto;

    @media(max-width: 900px;) {
    
    display: flex;
    flex-direction: column;
    }
`

export const FormCard = styled.div`
    background: linear-gradient(106.98deg, #ffb52bff 8.25%, #f7df77ff 151.71%);
    padding: 25px;
    width: 70vw;
    border-radius: 16px;
    box-shadow: 9px 9px 17.4px 1px rgba(0, 0, 0, 0.25);
    margin-left: ;
`

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    border-radius: 16px;
    width: 100%;
    
    input {
        padding: 4px;
        background: #FFFFFF;
        border: 1px solid rgba(0, 0, 0, 0.19);
        box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 8.4px rgba(0, 0, 0, 0.25);
        border-radius: 4px;
        text-align: center;
        font-size: 15px;
        font-weight: bold;
        }
        button {
        background-color: #303030ff;
        color: white;
        border: none;
        padding: 7px 12px;
        width: 100px;
        border-radius: 5px;
        cursor: pointer;
        font-weight: bold;
        font-size: 15px;
        }
        div{
        display: flex;
        gap: 10px;
        flex-direction: row;}
    `

export const ArrowIcon = styled.img`
    width: 50px;
    height: 50px;
    `

export const HeartIcon = styled.img`
    width: 25px;
    height: 25px;
    margin-right: 5px;
    `

export const ResultCard = styled.div`
    color: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 70vw;
    gap: 2px;
    padding: 15px;
    
    border-radius: 16px;
    background: linear-gradient(106.98deg, #1C1C1C 8.25%, #989898 151.71%);
    box-shadow: 9px 9px 17.4px 1px rgba(0, 0, 0, 0.25);


    div {
        display: flex;
        flex-direction: row;
}
`

export const InfoRefs = styled.div`
    display: flex;
    flex-direction: row;
    gap: 15px;
    
    @media(max-width: 900px){
    display: grid;
    grid-template-columns: 1fr 1fr;
    }

`
export const ScaleHeading = styled.h3`
  margin-bottom: 20px;
  color: ${({ scale }) => {
    switch (scale) {
      case 'Abaixo do peso':
        return '#98D1FF'; // Color for underweight
      case 'Normal':
        return '#99FFB8'; // Color for normal
      case 'Sobrepeso':
        return '#FFE396'; // Color for overweight
      case 'Obesidade':
        return '#FFBDBD'; // Color for obesity
      default:
        return '#fff'; // Default color
    }
  }};
`;

