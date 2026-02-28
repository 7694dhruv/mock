import React from "react";
import './img/istockphoto-1495088043-612x612.jpg'
import './App.css'

function App() {
  

  return (
    <>
      <div>
        <form action="get">
            <table>
                <tr>
                   <td> <input type="text" id="name" required/>name</td>
                </tr>
                <tr>
                    <td><input type="email" id="email" required/>email</td>
                </tr>
                <tr>
                    <td><input type="number" id="phone" required/>phone</td>
                </tr>
                <tr>
                   <td><input type="image" src="" alt="" id="img" required/>enter img</td> 
                </tr>
              <button type="submit">submit</button>
            </table>

            <table bgcolor="green" border="5">
                <tr>
                <th>id</th>
              <th>img</th>
              <th>name</th>
              <th>email</th>
              <th>phone</th>
                </tr>
                <tr>
                  <td>1</td>
                  <td><img src="./img/istockphoto-1495088043-612x612.jpg" alt="" /></td>
                  <td>dhruv</td>
                  <td>abc@gmail.com</td>
                  <td>45871225</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td><img src="./img/istockphoto-1495088043-612x612.jpg" alt="" /></td>
                  <td>dhruv</td>
                  <td>abc@gmail.com</td>
                  <td>45871225</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td><img src="./img/istockphoto-1495088043-612x612.jpg" alt="" /></td>
                  <td>dhruv</td>
                  <td>abc@gmail.com</td>
                  <td>45871225</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td><img src="./img/istockphoto-1495088043-612x612.jpg" alt="" /></td>
                  <td>dhruv</td>
                  <td>abc@gmail.com</td>
                  <td>45871225</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td><img src="./img/istockphoto-1495088043-612x612.jpg" alt="" /></td>
                  <td>dhruv</td>
                  <td>abc@gmail.com</td>
                  <td>45871225</td>
                </tr>

            </table>
        </form>
    </div>
    </>
  )
}

export default App
