import { Link, Outlet } from 'react-router-dom';
import {Query, useMutation, useQuery } from '@tanstack/react-query';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import {getData} from './http.js';
import InputField from './InputField.jsx';
import { useEffect } from 'react';


export default function DataForm() {
  
  const {data} = useQuery({
    queryKey: [' lala'],
    queryFn: getData});
    
  
    /**
    queryKey: ['bhddata'],
    queryFn: ()=>getData(
   **/

console.log(' ixxxnn app.js');

const color = '#216bf3';

useEffect(() => {
    document.documentElement.style.setProperty('--page-color', color);
  }, []);



if(data){
console.log(data);
const renderArray = [];
let _size = 0;

for(let i = 0;i<data.txnTablesData[1].colNames.length;i++){

   if(data.txnTablesData[1].colLength[i]) _size = data.txnTablesData[1].colLength[i];
   else if (data.txnTablesData[1].colTypes[i]=='number') _size=4;
   else _size = null;

   renderArray.push({
    fieldName: data.txnTablesData[1].colNames[i],
    value: data.txnTablesData[1].values[0] ? data.txnTablesData[0].values[0] : null,
    //size: data.txnTablesData[1].colLength[i] ? data.txnTablesData[1].colLength[i] : data.txnTablesData[1].colTypes[i]=='number' ? 8,
    size: _size,
    visible: data.txnTablesData[1].colIsVisible[i],
    type: data.txnTablesData[1].colTypes[i],
    style: data.txnTablesData[1].colTypes[i]=='number' ? {textAlign: "right"}: {textAlign: "left"}
  }
  );
}

console.log(renderArray.map((inputField) => <InputField {...inputField} />));
let j=1;


/*const fieldWidth = data.txnTablesData[3].colLength[1] +'remch';
const htmlAttributes = {
    fieldName: data.txnTablesData[3].colN1ames[1],
    value:data.txnTablesData[3].values[0][1],
    size: data.txnTablesData[3].colLength[1],
    visible: data.txnTablesData[3].colIsVisible[1],
    type: data.txnTablesData[3].colTypes[1],
    style: data.txnTablesData[3].colTypes[1]=='number' ? {textAlign: "right"}: {textAlign: "left"}
};
*/

  return (
    
    <>
   
    <div className="page">
      document.documentElement.style.setProperty("--page-color", "red");
      <Header/>
      <form className = "content-grid">
      <h2 className ="grid-title">dit gaat over Pietje</h2>
    {renderArray.map((inputField) => <InputField key = {inputField.fieldName} {...inputField} />)}
     </form>
     <Footer/>
     </div>
     </>
  
  );
}
}

