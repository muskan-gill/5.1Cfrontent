function Article(){
    
    return(
        <form style={{ display:"flex", flexDirection:"column", fontFamily:"sans-serif"}}>
            <h3 style={{background:"lightgrey"}}>What do you want to ask or share</h3>
            <p>
                This section is designed based on the type of post. It could be developed by conditional rendering. 
                <span style={{color:"red"}}> For post an article, the following section would be appeared.</span>
            </p>
            <label style={{display:"flex", flexDirection:"row"}}>
                <p style={{fontFamily:"sans-serif"}}>Title</p> <input type="text" placeholder="Enter a descriptive title" style={{border:"1px solid black", width:"100%", height:"30px", margin:"5px"}}/>
            </label>
            Abstract <input type="text" placeholder="Enter a 1-paragraph abstract" style={{padding:"10px", border:"1px solid black", height:"80px", width:"auto", margin:"5px"}}/>
            Article Text <textarea placeholder="Enter a 1-paragraph abstract" style={{padding:"10px", border:"1px solid black", height:"200px", width:"auto", resize:"vertical"}}/>
            <label style={{display:"flex", flexDirection:"row"}}>
                <p style={{fontFamily:"sans-serif"}}>Tags </p><input type="text" placeholder="Please add up to 3 tags to describe what your article is about e.g., java"   style={{border:"1px solid black", width:"100%", height:"30px", margin:"5px"}}/>
            </label>
            
            <button type="submit" style={{background:"grey", color:"black", padding:"10px", cursor:"pointer", marginLeft:"1300px"}}>Post</button>            
        </form>
    );
}
export default Article;