import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PageOne from './components/page1'
import PageTwo from './components/page2'
import PageThree from './components/page3'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<PageOne />}></Route>
          <Route path='/page3' element={<PageThree />}></Route>
          <Route path='/page2' element={<PageTwo />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
