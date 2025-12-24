
let url='https://script.google.com/macros/s/AKfycbwXrf-IpIyIxbGa2VpqpqeFc_3qczmnyEh1KRYeZvMbH93CR6s8akm6tLRijFXU7OlHyg/exec';

let form=document.querySelector('#form');
 form.addEventListener("submit",(e)=>{
    e.target.button="submiting";
    let d=new FormData(form);
    fetch(url,{
        method:"post",
        body: d
    }).then((res)=>res.text())
    .then((finalRes)=>{
        e.target.button="submited";

        console.log(finalRes)

          })
    e.preventDefault();
})
