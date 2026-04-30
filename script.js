
const studentForm = document.getElementById('studentForm');
const formContent = document.getElementById('formContent');
const successMessage = document.getElementById('successMessage');


studentForm.addEventListener('submit', function(event) {
  
    event.preventDefault();


    formContent.classList.add('hidden');
    successMessage.classList.remove('hidden');
    
    console.log("Registration Successful!");
});