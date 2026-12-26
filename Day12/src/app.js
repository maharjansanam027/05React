import React from 'react'
import ReactDOM from 'react-dom/client'
import {BrowserRouter, Routes, Route, Link} from 'react-router'
import Home from './Component/Home';
import Contact from './Component/Contact';
import About from './Component/About';

function App(){
    return(
        <>
        <BrowserRouter>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
        </nav>
            <Routes>
                <Route path='/' element={<Home/>}></Route>
                <Route path='/contact' element={<Contact/>}></Route>
                <Route path='/about' element={<About/>}></Route>
            </Routes>
        </BrowserRouter>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>)
