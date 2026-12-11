import React from 'react'
import ReactDOM from 'react-dom/client'

const arr = [{cloth:"T-shirt",offer:"10-20%off"},{cloth:"Pant",offer:"20-30%off"},{cloth:"sweter",offer:"80-90%off"},{cloth:"Towser",offer:"30-40%off"}]


function Card(props){
    return(
        <div id="card" style={{border:"2px solid black"}}>
            <div id="image">
                <img src="https://www.berluti.com/dw/image/v2/BBMR_PRD/on/demandware.static/-/Sites-masterCatalog_Berluti/default/dwb82db464/images/R31TTU92-002_alessandro-trousers-with-leather-detail_grey-caviar_berluti_01.jpg?sw=1320" alt="My image"/>
            </div>
            <div id="cardDetails">
                <h1 id="heading">{props.cloth}</h1>
                <h3 id="offer">20-40%off</h3>
                <h2 id="shopnow">shop now</h2>
            </div>
        </div>
    )
}


function App(){
    return(
        <>
        {
           arr.map((values,index)=> <Card cloth={values.cloth} offer={values.offer} key={index}/>)
        }   
        </>
    )
}
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>)