

import {use, useState} from 'react';

function Project2(){
    // Boshlang'ich son 0 ga teng
    const [son, setSon]=useState(0);
    const [daraja,dson]=useState(0);
    const oshirish = () =>{
        setSon(son + 1); // Set funksiyasi ishga tushsa, React sahifani yangilaydi
    };
    const doshirish = ()=> {
        dson(daraja+1)
    }
    const dkamaytirish = ()=> {
        dson(daraja-1);
    }
    const kamaytirish = () => {
        setSon(son - 1);
    };

    return(
        <div style={{textAlign: 'center', marginTop: '30px', padding:'20px', border:'3px solid black'}}>
            {/* <h2 style={{color:'green'}}>Hozirgi sanoq: {son}</h2> */}
            <h2 style={{color:'green'}}>Hozirgi sanoq: {son}   Daraja: <sup>{daraja}</sup> = {Math.pow(son,daraja)} </h2>
            
            {/* 1. Tugma bosilganda sonni oshirish */}
            <button onClick={oshirish} style={{padding:'10px 20px', fontSize:'18px', marginRight:'10px', backgroundColor:'aquamarine'}} id='a'>
                Oshirish (+)
            </button>

            <button onClick={kamaytirish} style={{padding:'10px 20px', fontSize:'18px',marginRight:'10px', backgroundColor:'aquamarine'}} id='b'>
                Kamaytirish (-)
            </button>

            <button onClick={doshirish} style={{padding:'10px 20px', fontSize:'18px',marginRight:'10px', backgroundColor:'aquamarine'}} id='c'>
                Daraja (+)
            </button>

            <button onClick={dkamaytirish} style={{padding:'10px 20px', fontSize:'18px', marginRight:'10px', backgroundColor:'aquamarine'}} id='d'>
                Daraja (-)
            </button>

            {/* 2.Tugma bosilganda sonni 0 qilish (inline funksiya) */}
            <button onClick={() => {setSon(0), dson(0)}} style={{padding:'10px 20px', fontSize:'18px', backgroundColor:'aquamarine'}} id='e'>
                Nollash
            </button>
        </div>
    );
}

export default Project2;