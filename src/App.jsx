import { useState } from 'react'
import Header from './components/Header'
import Result from './components/Result'
import UserInput from './components/UserInput'

function App() {
  const [inputObj, setInputObj] = useState({
    initialInvestment: '',
    annualInvestment: '',
    expectedReturn: '',
    duration: '',
  })

  const isInputVaild = Number(inputObj.duration) > 0

  const onChangeInputHandler = (e, label) => {
    setInputObj(prevObj => {
      return { ...prevObj, [label]: Number(e.target.value) }
    })
  }

  return (
    <>
      <Header />
      <UserInput inputObj={inputObj} onChange={onChangeInputHandler} />
      {isInputVaild ? (
        <Result inputObj={inputObj} />
      ) : (
        <p className="center">Please enter a duration greater than zero.</p>
      )}
    </>
  )
}

export default App
