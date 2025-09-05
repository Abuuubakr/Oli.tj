import { Route, Routes } from 'react-router-dom';
import Layout from './Layout'
import Home from './pages/Home';
import Forkids from './pages/forkids';
import Forwomen from './pages/forwomen';
import Personal from './pages/personal';
import Product from './pages/Product';
import Korzina from './pages/Korzina';
import Favourites from './pages/Favourites';
import Order from './pages/Order';
import Info from './pages/Info';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Layout/>}>
            <Route index element={<Home/>}/>
            <Route path='/personal' element={<Personal/>}/>
            <Route path='/forkids' element={<Forkids/>}/>
            <Route path='/forwomen' element={<Forwomen/>}/>
            <Route path='/:id' element={<Product/>}/>
            <Route path='/korzina' element={<Korzina/>}/>
            <Route path='/favourites' element={<Favourites/>}/>
            <Route path='/order' element={<Order/>}/>
            <Route path='/info' element={<Info/>}/>
        </Route>
      </Routes>
    </div>
  );
}

export default App;

