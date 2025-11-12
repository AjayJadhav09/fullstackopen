import Header from './components/header'
import Body from './components/body'
const App = () => {
  return (
    <>
    <Header course={"Full Stack"} />
    <Body
      module={"Fundamentals of React"}
      summery={"This is a summary of the module"}
      time={"10 minutes"}
    />
    </>
  )
}

export default App