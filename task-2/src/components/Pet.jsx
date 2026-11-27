import { useState } from "react";

//დავალების მიზანია, როდესაც ხელს დავაჭერთ ღილაკს ტექსტი შეიცვალოს და გახდეს "Adopted" წარსულ ფორმაში!! (პ.ს ეხლა ღილაკის სახელია "Adopt" დააკვირდით კარგად)
// ბონუს დავალება როდესაც button ტექსტი გახდება "Adopted" ასევე გავთიშოთ ღილაკი "disable" prop-ის დახმარებით

//უნდა გამოვიყენოთ
//useState
//onClick event

export default function Pet({ name, image }) {
  let adoptbutton = "adopt"
  return (
    
    <div className="pet-card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <button onclick={adoptbutton = "adopted"}>{adoptbutton}</button>
    </div>
  );
}
