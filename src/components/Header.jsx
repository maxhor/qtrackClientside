export default function Header({ children }) {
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

 <div className="dropdown"><img src="http://localhost:3000/getImg"/></div>

      {children}
      </header>
    </>
  );
}
