import React,{use, useState} from 'react';

function SimpleForm(){
const[Username,setUsername]=useState('');

const[error,setError]=useState('');
function handleSubmit(e){
e.preventDefault();

if(!Username){
        setError("Please enter your name");
}

    else{
        setError('');
        alert('Form submitted:'+Username);
    }
}
return(
    <form onSubmit = {handleSubmit}>
        <input type='text' value={Username} onChange={(e)=>setUsername(e.target.value)} placeholder='Your name' />
        <div style={{color:'red'}}>{error}</div>
        <button type='submit'>Submit</button>

    </form>
    

);
}

export default SimpleForm;