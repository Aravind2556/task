import React from 'react';
import { Header } from "./componets/Header"
import { Home } from './componets/Home';
import { About } from './componets/About';
import { Contact } from './componets/Contact';
import { Footer } from './componets/Footer';
function App (){
  return (
    <div>
       <Header/>
       <Home/>
       <About/>
       <Contact /> 
       <Footer/>   
    </div>
  )
}

export default App

