import {useGlobal_DB_Data,useGlobalMenu} from '../utils/useGlobal_DB_Data.jsx';
import {useGlobalState} from '../utils/useGlobalState.jsx';




export default function NavBar() 
{
const navBarArray = [];
const menu = useGlobalMenu();

let hoofdMenunr = undefined;
let hoofdMenuCount=-1;

const handleUserChoice = (event) => {
    console.log(event);
}

for (let menu_item of menu)
{ if (menu_item.HOOFDMENUNR != hoofdMenunr )
   { hoofdMenuCount++; 
    hoofdMenunr = menu_item.HOOFDMENUNR;
    navBarArray.push({Hoofdmenunaam:menu_item.HOOFDMENUNAAM,
    menuItems: []});}
    
navBarArray[hoofdMenuCount].menuItems.push({
    menuNR: menu_item.MENUNR,
    menuNaam: menu_item.NAAM,
    txType: menu_item.TXTYPE,
    route: menu_item.ROUTE
})


}

let a = 0;





return(


<nav  className="navbar">

   {navBarArray.map((hoofdMenuItem => 
     (
   
     <div key = {hoofdMenuItem.Hoofdmenunaam} className="dropdown"  title = {hoofdMenuItem.Hoofdmenunaam}>
        <button className="dropbtn" >{hoofdMenuItem.Hoofdmenunaam}</button>
     <div className="dropdown-content" >
      {hoofdMenuItem.menuItems.map((menuItem) =>(
        
      <li key = {menuItem.menuNaam}  className ="dropdown-item" title = {menuItem.menuNaam} 
       onClick={(event) => {handleUserChoice(menuItem.menuNR);}} >
     {menuItem.menuNaam}</li>)
)}

     </div>

     </div>
  
      )

   )) 
   
   
   }
     
</nav>

);

}

{/*
    <div className="dropdown">
  <button className="dropbtn">Dropdqqown</button>
  <div className="dropdown-content">
    <a href="#">Link 1q</a>
    <a href="#">Link 2</a>
    <a href="#">Link 3</a>
  </div>
</div>
*/}