let h1=document.querySelector('h1');
let plusbtn=document.querySelector('.max');
let minusbtn=document.querySelector('.min');
let Resetbtn=document.querySelector('.reset');
let input=document.querySelector('input');
let countvalue=0;

plusbtn.addEventListener('click',function(){
     console.log(this.innerText);
     if (this.innerText=='+') {
         
        let inpvalue= input.value;
        countvalue= countvalue+ parseInt(inpvalue);
        h1.innerText=countvalue;
     }
    
});
minusbtn.addEventListener('click',function(){
     
     if (this.innerText=='-') {

       let inpvalue= input.value;
       countvalue= countvalue-parseInt(inpvalue);
        h1.innerText=countvalue;
     }
    
});
Resetbtn.addEventListener('click',function(){
     
     if (this.innerText=='Reset') {
        
      countvalue='';
        h1.innerText='';
     }
    
});

