import Header from './Header.jsx';
import Footer from './footer.jsx'; 
import Colour from './Colour.css';
import Button from './Button.jsx';
import Cross from './Cross.jpg'
import Welcome from './WelcomeComponent.js'
import UsernameForm from './UsernameForm.jsx';
import navbar from './navbar.css'


import './App.css';

function App() {
  return (
    <div class = "container">
      <Header/>
      <img src={require('./Cross.jpg')} alt='Logo' style={{width: '240px', height:'120px'}} ></img>
      <div className='App'> 
        <h1>React Form Validation</h1>
      <UsernameForm/>
      </div>
      <Footer/>
      <Button/>
      <Welcome name ="Bob" age ={30}/>
      <Welcome name= "Alice" age = {25} />
    
    </div>
  );
}

export default App;
