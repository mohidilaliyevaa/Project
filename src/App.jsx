import {BrowserRouter, Routes, Route,Link} from 'react-router-dom'
import './App.css'
import Homepage from './Homepage'; 
import ProjectApp from './ProjectApp';
import Project2App from './Project2App';
import Project3 from './Project3';
import Project3Appxxx from './Project3App';
// import Project3App from './Project3App';
import Contact from './Contact';
import CurrencyConverterApp from './ConventorApp';
import TranslateApp from './translateApp';
import TranslateApppp from './translateApp';



const Home = () => <h2 style={{ fontFamily:'emoji', marginTop:'30px'}}> 📝 This is my personal portfolio site.</h2>;
const About = () => <h2 style={{ fontFamily:'emoji', marginTop:'30px' }}> 📜 This is where I showcase my work, projects, and skills.</h2>; 

function App(){

return (
  <BrowserRouter>
  <nav style={{padding:'20px', background:'#55cce1', border:'2px solid blue', borderRadius:'10px'}}>
    <Link to="/"  style={{marginRight:'50px', color:'blue', textDecoration:'none'}}> Home</Link>
    <Link to="/Contact" style={{marginRight:'50px', color:'blue', textDecoration:'none'}}>Contact</Link>
    <Link to="/Homepage" style={{marginRight:'50px',color:'blue', textDecoration:'none'}}>About Me</Link>
    <Link to="/Project" style={{marginRight:'50px',color:'blue', textDecoration:'none'}}>Project_1</Link>
    <Link to="/Project2" style={{marginRight:'50px',color:'blue', textDecoration:'none'}}>Project_2</Link>
    <Link to="/Project3" style={{marginRight:'50px',color:'blue', textDecoration:'none'}}>Project_3</Link>
    <Link to="/CurrencyConverter" style={{marginRight:'50px',color:'blue', textDecoration:'none'}}>Project_4</Link>
    <Link to="/Translator" style={{marginRight:'50px',color:'blue', textDecoration:'none'}}>Project_5</Link>
    


  </nav>
  <div style={{padding:'20px'}}>
    <Routes>
     <Route path="/" element={< Home />} />
     <Route path="/Contact" element={<Contact />} />
     <Route path="/Homepage" element={<Homepage />} />
     <Route path="/Project" element={<ProjectApp />} />
     <Route path="/Project2" element={<Project2App/>}/>
     <Route path="/Project3" element={<Project3Appxxx/>}/>
     <Route path="/CurrencyConverter" element={<CurrencyConverterApp/>}/>
     <Route path="/Translator" element={<TranslateApppp />}/>






    </Routes>
  </div>
  </BrowserRouter> 
)
};

export default App;
