import {GlobalUpdateFn } from '../utils/useGlobal_DB_Data.jsx'


export default function InputField(props) 
{
const {fieldName,name,visible,value,size,style,updateFN} = props;

//const {fieldName} = attributes;

const log = (gett) => 
    console.log (gett);

//<input id={fieldName} value={value} size = {size} visible={visible} type = {type} style = {style}></input>

if(visible){
return(
    <div>

 <span style={{ display: 'inline-block', width: '10rem' }}>

<label htmlFor ={fieldName} style={{ backgroundColor:"rgba(255,255,255,0.2)" }} >{fieldName}</label>
 </span>


<input id={fieldName} name = {name} defaultValue={value} size = {size} style = {style} onBlur = {(_input) => {GlobalUpdateFn(_input.target.name,_input.target.value)} }></input>

</div>
);
}
}