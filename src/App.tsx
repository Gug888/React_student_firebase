import React from 'react';
import logo from './logo.svg';
import './App.css';
import {BrowserRouter,Routes} from 'react-router-dom'
import { Menu } from './Menu';
import { MyRouter } from './Routeer/MyRouter';
function App() {
  return (
    <div className="App">
<BrowserRouter>
<Menu/>

  <MyRouter/>

</BrowserRouter>
    </div>
  );
}

export default App;
