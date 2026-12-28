import { Link, Outlet } from "react-router";

export default function Details(){
    return(
        <>
            <nav>
                <Link to="/Details">Details</Link>
                <Link to="username">Username</Link>
                <Link to="explain">Explanation</Link>
            </nav>
            <h1>This is Details Page</h1>
            <Outlet/>
        </>
    )
}
