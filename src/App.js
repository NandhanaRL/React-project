import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import { Home } from './Components/Home/home';
import { Cart } from './Components/Cart/cart';
import {Login} from './Components/Login/login';

function App() {
  return (
  <>
  <Home/>
  <Cart/>
  <Login/>
  </>
    
  );
}

export default App;
