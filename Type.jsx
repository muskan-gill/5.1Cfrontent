function Type({typeis, setTypeis}){
    
    return(
        <div>
            <label>
                <input type="radio" value="question" checked={typeis === "question"} onChange={()=>setTypeis("question")}/>
                Question
            </label>
            <label>
                <input type="radio" value="article" checked={typeis === "article"} onChange={()=>setTypeis("article")}/>
                Article
            </label>
        </div>
    )
}
export default Type;