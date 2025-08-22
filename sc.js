const user=(data)=>{
 const ot=document.getElementById('userin')
 console.log(ot.value+=data);

}
const allclear=()=>{  
const ot=document.getElementById('userin')
ot.value=""
ot.placeholder=0
}
const op=()=>{
     const ot=document.getElementById('userin')

}
const re=()=>{
     const ot=document.getElementById('userin')
     ot.value= ot.value.slice(0,-1)
}

const results=()=>{

     const ot=document.getElementById('userin')
          try {
          ot.value =eval(ot.value)
          } catch (error) {
               ot.value=""
               ot.placeholder="invalid!!"
          }
          finally{
               console.log("task completed");
               
          }

}