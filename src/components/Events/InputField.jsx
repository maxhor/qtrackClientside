export default function InputField(props) 
{
const {fieldName,value,size,type,visible,style} = props;

//const {fieldName} = attributes;



//<input id={fieldName} value={value} size = {size} visible={visible} type = {type} style = {style}></input>

if(visible){
return(
    <div>

 <span style={{ display: 'inline-block', width: '10rem' }}>

<label htmlFor ={fieldName} style={{ backgroundColor:"rgba(255,255,255,0.2)" }} >{fieldName}</label>
 </span>


<input id={fieldName} defaultValue={value} size = {size} style = {style}></input>

</div>
);
}
}