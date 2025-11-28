 import "./Button.css"
 

 function Button ({text, style, onClick}) {

   let buttonClass = style == "primary" ? "button" : "second"

   return <button onClick ={onClick} className={buttonClass}>{text}</button>
 }

 export default Button