import { useState } from "react"
import Type from "./Type";
import Question from "./Question";
import Article from "./Article";

function File(){
    const [typeis, setTypeis] = useState("question");
    return(
        <div style={{fontFamily:"sans-serif"}}>
            <h3 style={{background:"lightgrey"}}>New Post</h3>
            <div style={{display:"flex", flexDirection:"row"}}>
                Select Post Type: <Type typeis={typeis} setTypeis={setTypeis} />
            </div>
            <div>
                {typeis === "question" ? <Question /> : <Article />}
            </div>
            
        </div>
    )
}
export default File