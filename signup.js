const form = document.getElementById('signupForm');
const newBtn = document.getElementById('newBtn');
newBtn.addEventListener('click', function(e) {
 e.preventDefault();
 document.querySelectorAll('error').forEach
 (err => err.textContent='');
 document.getElementById('successMessage').textContent='';
 
 const name = document.getElementById('name').value;
 
const lastName= document.getElementById('lastName').value;
 
 const email= document.getElementById('email').value.trim();
 
 const password= document.getElementById('password').value.trim();
 
 const message = document.getElementById('message').value;
 
 const select = document.getElementById('select').value;
 
 let valid = true;
 
 if (name===''){
  document.getElementById('nameError').textContent='First name is required';
  valid=false;
 }
 
 if (lastName===''){
  document.getElementById('lastnameError').textContent='Last name is required';
  valid=false;
 }
 
 const emailPattern = /[^ ]+@[^ ]+[a-z]{2, 3}$/;
 if (email === '') {
  document.getElementById('emailError').textContent = 'Email is required';
  valid = false;
 } else if (!email.match(emailPattern)) {
  document.getElementById('emailPattern').textContent = 'Enter a valid email address';
  valid = false;
 }
 
 if (password === '') {
  document.getElementById('passwordError').textContent = 'Password is required';
  valid = false;
 }
 
 if (message===''){
  document.getElementById('messageError').textContent='Description is required for confirmation';
  valid=false;
 }
 
 if (select===''){
  document.getElementById('selectError').textContent='Gender is required';
  valid=false;
 }
 
 if(valid){
  document.getElementById('successMessage')
 }

 
})