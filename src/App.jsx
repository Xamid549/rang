import  './App.css'

function App() {


   function yashil(){
     
       document.body.style.backgroundColor="green";
       }
   function kok(){
     
       document.body.style.backgroundColor="blue";
       }
   function qizil(){
     
       document.body.style.backgroundColor="red";
       }

         return (
    <div>

          <button onClick={yashil}>Yashil</button>
          <button onClick={kok}>Ko'k</button>
          <button onClick={qizil}>Qizil</button>

    </div>
  )
}

   



export default App