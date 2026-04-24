// LiveInput.jsx
import { useState } from "react";

function Project3() {
    const [matn, setMatn]= useState('');

    return(
        <div style={{padding:'20px', marginTop:'20px',border:'3px solid black'}}>
            <h3>Jonli Matn yozish:</h3>

            <input
             type="text"
             placeholder="Matn kiriting ...." 
             value={matn}
             onChange={(e) => setMatn(e.target.value)}
            //  Har bir harf yozilganda state o'zgaradi
            style={{padding: '10px', fontSize:'16px', width:'250px'}}
             />
             
             <h4 style={{color:'blue'}}>Siz yozayotgan matn:  {matn}</h4>
        </div>
    );
}

export default Project3;