import logo from './logo.svg';
import './App.css';
import  {BrowserRouter, Route, Routes } from 'react-router-dom'
import ListaDeMarcas from './Componentes/ListaDeMarcas';
import Login from './Paginas/Login';

function App() {
  return (
     <BrowserRouter>
           
           <Routes>
           <Route path='/login' >
          <Route path='' element={<Login></Login>} />
        </Route>

           <Route path='/marca' element={<ListaDeMarcas></ListaDeMarcas>}  >
                
                </Route>
           </Routes>
       
        
     </BrowserRouter>
  );
}

export default App;
