import {Container, Content, Row} from './styles'
import Input from './components/Input'
import Button from './components/Button'
import { useState } from 'react'


const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0')
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState(''); // Armazena a operação pendente

  const handleAddNumber = (number) =>{
    // Permite digitar ponto decimal apenas se ainda não houver um
    if (number === '.' && currentNumber.includes('.')) {
        return;
    }
    // Lógica para adicionar números
    setCurrentNumber(prev => `${prev === '0' || operation === '=' ? '' : prev}${number}`);
  }

  const handleOnClear = () =>{
    setCurrentNumber('0')
    setFirstNumber('0')
    setOperation('')
  }
  
  //Centraliza a lógica de cálculo
  const handleCalculate = (op) => {
    const num1 = Number(firstNumber);
    const num2 = Number(currentNumber);
    let result = 0;

    switch (op) {
      case '+':
        result = num1 + num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '*':
        result = num1 * num2;
        break;
      case '/':
        result = num1 / num2;
        break;
      default:
        return;
    }
    
    // O resultado se torna o novo currentNumber
    setCurrentNumber(String(result));
    // E o resultado se torna o novo firstNumber para encadear a próxima operação
    setFirstNumber(String(result)); 
  };


  //Manipulador Único para Operadores (+, -, *, /)
  const handleOperator = (nextOperation) => {
    if (firstNumber !== '0' && operation !== '') {
      // Se já houver uma operação pendente, executa-a primeiro (encadeamento)
      handleCalculate(operation);
    } 
    
    if (firstNumber === '0' || operation === '=') {
        // Se for o primeiro número ou após um '=', armazena o currentNumber como firstNumber
        setFirstNumber(currentNumber);
    }
    
    // Define a nova operação e limpa o currentNumber para a entrada do próximo número
    setOperation(nextOperation);
    setCurrentNumber('0');
  }


  // Manipulador para o Sinal de Igual 
  const handleEquals = () => {
    if (firstNumber !== '0' && operation !== '' && currentNumber !== '0'){
      handleCalculate(operation); 
      setFirstNumber('0');       
      setOperation('=');         
    }
  }


  return (
    <Container>
        <Content>
          <Input value={currentNumber}/>
          <Row>
            <Button label='C' onClick={handleOnClear}/>
            <Button label='/' onClick={() => handleOperator('/')}/>
            <Button label='X' onClick={() => handleOperator('*')}/> 
            <Button label='-' onClick={() => handleOperator('-')}/>          
          </Row>       
            <Row>
            <Button label='7' onClick={() => handleAddNumber('7')}/>
            <Button label='8' onClick={() => handleAddNumber('8')}/>
            <Button label='9' onClick={() => handleAddNumber('9')}/>
            <Button label='+' onClick={() => handleOperator('+')}/>          
          </Row>
            <Row>
            <Button label='4' onClick={() => handleAddNumber('4')}/>
            <Button label='5' onClick={() => handleAddNumber('5')}/>
            <Button label='6' onClick={() => handleAddNumber('6')}/>
            <Button label='0' onClick={() => handleAddNumber('0')}/>
          </Row>
          <Row>
            <Button label='1' onClick={() => handleAddNumber('1')}/>
            <Button label='2' onClick={() => handleAddNumber('2')}/>
            <Button label='3' onClick={() => handleAddNumber('3')}/>
            <Button label='=' onClick={handleEquals}/>          
          </Row>
        </Content>
    </Container>  

  );
}


export default App;
