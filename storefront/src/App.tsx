import { Collections } from "./Collections"
import {Herosection} from "./Herosection"
// import index.css
export default function App(){
    return(
        <div className="app">
            <Herosection/>
            <Collections/>
        </div>
    )
}