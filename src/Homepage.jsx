import './Homepage.css'
import Picture from './assets/Picture.jpg'
function Homepage(){
    return (
        <div id='cant'>
            <div className='container1'>
                <img src={Picture} style={{width:'200px', height:'200px',borderRadius:'100px'}}/> 
             </div>
          

            <div className='container2'>
                <div className='div'>
                <h1 id='id1'>Hi, I'm Mohidil 👋</h1>
                 <h2 id='id2'>I'm a Full Stack Developer.</h2>
                 </div>

                <div className='container3'>
                    <p>☕ fueled by coffee</p>
                    <p>🌎 based in the Uzb</p>
                    <p>💼 Systems Engineer at Google</p>
                    <p>📧 mohidilaliyeva894@gmail.com</p>
                </div>

             </div>
             
    </div>
    )
};
export default Homepage;