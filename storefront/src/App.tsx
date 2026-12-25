import { About_us } from "./About_us"
import { Collections } from "./Collections"
import { Featured } from "./Featured"
import {Herosection} from "./Herosection"

export default function App(){
    return(
        <div className="app">
            <Herosection/>
            <About_us/>
            <Collections/>
            <Featured/>
        </div>
    )
}