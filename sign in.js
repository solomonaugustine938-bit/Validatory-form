const form =document.getElementById('signform');
const newBtn=document.getElementById('newBtn');
newBtn.addEventListener('click',function (e) {
 e.preventDefault();
 document.querySelectorAll('error').forEach
 (err => err.textContent ='');
 document.getElementById('successMessage').textContent ='';
 const email =document.getElementById('email').value.trim();
 
 const password= document.getElementById('password').value.trim();
 
 let valid =true;
 
 const emailPattern = '/[^ ]+@[^ ]+[a-z]{2, 3}$/';
 if (email==='') {
  document.getElementById('emailError').textContent='Email is required to sign In';
  valid=false;
 } else if (!email.match(emailPattern)){document.getElementById('emailPattern').textContent='Enter a valid email address';
  valid=false;
 }
 
if (password===''){
 document.getElementById('passwordError').textContent='Password is required to sign In';
 valid=false;
}
 
 if(valid){
  document.getElementById('successMessage').textContent='Oops you do not have an account';
  form.reset();
 }
});