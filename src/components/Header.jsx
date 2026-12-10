import { useDataGlobal } from "./utils/useDataGlobal";

ttip = <div class = "tooltip" 

export default function Header({ children }) {
 console.log(' render header');
 let image = null;
  const [selectedRow,setSelectedRow] = useDataGlobal();

  if (selectedRow != undefined) {
   // image = <div className="dropdown" onClick={()=>setSelectedRow(undefined)}><img src="http://localhost:3000/getImg"/></div>
    image = <div class="tooltip" onClick={() => setSelectedRow(undefined)}><img src="http://localhost:3000/getImg"/><span class="tooltiptext">click om tabel weer te zien</span></div>
  }

  return (
    <>
  
      <header className = "header">
       
     <div className="dropdown">
  <button className="dropbtn">Dropdown</button>
  <div className="dropdown-content">
    <a href="#">Link 1</a>
    <a href="#">Link 2</a>
    <a href="#">Link 3</a>
  </div>
</div>

<div className="dropdown">
  <button className="dropbtn">Dropdqqown</button>
  <div className="dropdown-content">
    <a href="#">Link 1q</a>
    <a href="#">Link 2</a>
    <a href="#">Link 3</a>
  </div>
</div>

 {image}

  
      </header>
    </>
  );
}
