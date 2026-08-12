let btns=document.querySelectorAll('button');
for(let btn of btns){
    btn.addEventListener('click',function(){
        if(btn!=AC && btn!=DEL && btn!=equal){
        let input=document.querySelector('input');  
        let btnValue=btn.innerText;
        input.value+=btnValue;
        }
    });

    
}
let AC=document.getElementById('AC');
AC.addEventListener('click',function(){
    let input=document.querySelector('input');
    input.value='';
});
let DEL=document.getElementById('DEL');
DEL.addEventListener('click',function(){
    let input=document.querySelector('input');
    input.value=input.value.slice(0,-1);
});
let equal=document.querySelector('#equal');
equal.addEventListener('click',function(){
    let input=document.querySelector('input');
    input.value=eval(input.value);
});