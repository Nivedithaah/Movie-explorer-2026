import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import View from './Pages/View'
import PageNotFound from './Pages/PageNotFound'
import { Routes, Route } from 'react-router-dom'
import AddMovie from './Pages/AddMovie'
import EditMovie from './Pages/EditMovie'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/view/:id' element={<View/>}/>
      <Route path='/addmovie' element={<AddMovie/>}/>
      <Route path='/*' element={<PageNotFound/>}/>
      <Route path='/edit/:id' element={<EditMovie/>}/>

    </Routes>
  )
}

export default App