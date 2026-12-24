import { About_us } from "./About_us"
import { Collections } from "./Collections"
import {Herosection} from "./Herosection"
// import index.css
export default function App(){
    return(
        <div className="app">
            <Herosection/>
            <About_us/>
            <Collections/>
        </div>
    )
}