import languages from "../languages"
import {useState} from "react"
import Card from "./assets/components/Card"

export default function State() {
const [currentIndex, setCurrentIndex] = useState(0);
    return (<section>
        <h1>Learn web development</h1>
        <div className="container">
            {languages.map((language,index) =>
                <button key={language.id} 
                 onClick={() => setCurrentIndex(index)}
                 className="mx-20"
                 >{language.title}</button>
                 
           )}
        </div>
        
    </section>
    )
}