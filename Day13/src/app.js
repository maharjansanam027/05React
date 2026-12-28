import React from 'react'
import ReactDOM from 'react-dom/client'
import {BrowserRouter, Routes, Route, Link} from 'react-router'
import Home from './Component/Home';
import Contact from './Component/Contact';
import About from './Component/About';
import Details from './Component/Details';
import Username from './Component/Username';
import Zero from './Component/Zero';
import Explanation from './Component/Explanation';
import Github from './Component/Github';

function App(){
    return(
        <>
        <BrowserRouter>
        <nav className='navbar'>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/details">Details</Link>
            <Link to="/github">Github</Link>
        </nav>
            <Routes>
                <Route path='/' element={<Home/>}></Route>
                <Route path='/contact' element={<Contact/>}></Route>
                <Route path='/about' element={<About/>}></Route>
                <Route path='/details' element={<Details/>}>
                    <Route index element={<Zero/>}></Route>
                    <Route path='username' element={<Username/>}></Route>
                    <Route path='explain' element={<Explanation/>}></Route>
                </Route>
                <Route path='/github/:name' element={<Github/>}></Route>
            </Routes>
        </BrowserRouter>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>)
