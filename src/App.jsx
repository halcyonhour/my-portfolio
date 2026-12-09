import './App.css'

function App() {

  const yourName = "Jen";

  const currentYear = 2026;

  const favColor = "cherry red";


  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>My favorite color is {favColor}.</p> 

      <p> I am looking forward to building  </p>

      <ul> 
          <li>Apps</li>
          <li>Websites</li>
          <li>Projects</li>
        
      </ul>
    </div>

  );

}


export default App;
