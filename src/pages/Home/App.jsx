import { useState, useRef, useEffect } from 'react'
import {
  Container,
  Header,
  MainImage,
  Menu,
  ContainerCards,
  FormCard,
  Form,
  ArrowIcon,
  ResultCard,
  HeartIcon,
  InfoRefs,
  ScaleHeading
} from './styles.js'
import PropTypes from 'prop-types'


import Image from '../../../src/assets/imc.png'
import burguerMenu from '../../../src/assets/menu.png'
import Arrow from '../../../src/assets/icon.png'
import Heart from '../../../src/assets/heart.png'

import ScaleImc from '../../components/Scale-Imc'
import FormDiv from '../../components/FormCard/index.jsx'


function App() {
  const [imc, setImc] = useState('')
  const [scale, setScale] = useState('')
  const InputHigh = useRef()
  const InputWeight = useRef()

  function CalcImc() {
    const data = {
      high: parseFloat(InputHigh.current.value),
      weight: parseInt(InputWeight.current.value)
    }
    if (data.high < 0) {
      window.alert("O Valor de altura é invalido")
    }
    else if (data.weight < 0) {
      window.alert("O valor do peso é Invalido")
    }
    else {
      const newHigh = data.high ** 2
      const result = parseFloat(data.weight / newHigh).toFixed(2)
      setImc(result)
      Scale(result)
    }
  }

  useEffect(() => {
    if (imc) {
      Scale(imc)
    }
  }, [imc])

  function Scale(imc) {
    if (imc < 18.5) {
      setScale('Abaixo do peso')
    }
    else if (imc >= 18.5 && imc <= 24.9) {
      setScale(
        'Normal'
      )
    }
    else if (imc >= 25 && imc <= 29.9) {
      setScale('Sobrepeso')
    }
    else if (imc >= 30) {
      setScale('Obesidade')
    }
    else {
      setScale('')
    }
  }
  function Restore() {
    setImc('')
    setScale('')
    InputHigh.current.value = ''
    InputWeight.current.value = ''
  }


  return (
    <Container>
      <Header>
        <Menu src={burguerMenu}></Menu>
        <input type="text" placeholder='' />
        <h1>IMC</h1>
      </Header>
      <MainImage src={Image}></MainImage>
      <ContainerCards>
        <FormCard>
          <Form action="">
            <h2>Calcule seu IMC</h2>
            <input type="number" step={0.01} min={0} placeholder='Digite sua altura(M)' ref={InputHigh} />
            <input type="number" placeholder='Digite seu peso(kg)' ref={InputWeight} />
           <div>
            <button onClick={CalcImc} type='button'>Calcular</button>
            <button>Restaurar</button>
           </div>
          </Form>
        </FormCard>
        <ArrowIcon src={Arrow} />
        <ResultCard>
          <div>
            <HeartIcon src={Heart} />
            <h2>Resultado</h2>
          </div>
          <h1>{imc}</h1>
          <ScaleHeading scale={scale}>{scale}</ScaleHeading>
          <p>Escala de IMC</p>
          <InfoRefs>
            <ScaleImc theme='blue'>
              &lsaquo;18.5<br />Baixo
            </ScaleImc>
            <ScaleImc theme='green'>18.5 - 24.9<br />Normal</ScaleImc>
            <ScaleImc theme='yellow'>25 - 29.9<br />Sobrepeso</ScaleImc>
            <ScaleImc theme='red'>&ge;30<br />Obesidade</ScaleImc>
          </InfoRefs>
        </ResultCard>
      </ContainerCards>
    </Container>
  )
}

export default App
