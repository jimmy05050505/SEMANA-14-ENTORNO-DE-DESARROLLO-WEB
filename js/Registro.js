document.getElementById('registrationForm').addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            
            const code = document.getElementById('code').value;
            if (code.trim() === '' || !/^[A-Z0-9]{6,10}$/.test(code)) {
                document.getElementById('code-error').textContent = 'El código debe tener entre 6 y 10 caracteres alfanuméricos';
                isValid = false;
            } else {
                document.getElementById('code-error').textContent = '';
            }
            
        
            const dni = document.getElementById('dni').value;
            if (dni.trim() === '' || !/^\d{8}$/.test(dni)) {
                document.getElementById('dni-error').textContent = 'Ingrese un DNI válido de 8 dígitos';
                isValid = false;
            } else {
                document.getElementById('dni-error').textContent = '';
            }
            
        
            const name = document.getElementById('name').value;
            if (name.trim() === '' || name.length < 2) {
                document.getElementById('name-error').textContent = 'Ingrese sus nombres completos';
                isValid = false;
            } else {
                document.getElementById('name-error').textContent = '';
            }
            
        
            const lastname = document.getElementById('lastname').value;
            if (lastname.trim() === '' || lastname.length < 2) {
                document.getElementById('lastname-error').textContent = 'Ingrese sus apellidos completos';
                isValid = false;
            } else {
                document.getElementById('lastname-error').textContent = '';
            }
            
            
            const email = document.getElementById('email').value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                document.getElementById('email-error').textContent = 'Ingrese un correo electrónico válido';
                isValid = false;
            } else {
                document.getElementById('email-error').textContent = '';
            }
            
         
            const phone = document.getElementById('phone').value;
            if (phone.trim() === '' || !/^\d{9}$/.test(phone)) {
                document.getElementById('phone-error').textContent = 'Ingrese un número de teléfono válido de 9 dígitos';
                isValid = false;
            } else {
                document.getElementById('phone-error').textContent = '';
            }
            
           
            const address = document.getElementById('address').value;
            if (address.trim() === '' || address.length < 10) {
                document.getElementById('address-error').textContent = 'Ingrese una dirección válida';
                isValid = false;
            } else {
                document.getElementById('address-error').textContent = '';
            }
            
            
            const birthdate = document.getElementById('birthdate').value;
            if (birthdate.trim() === '') {
                document.getElementById('birthdate-error').textContent = 'Ingrese su fecha de nacimiento';
                isValid = false;
            } else {
                document.getElementById('birthdate-error').textContent = '';
            }
            
            
            const gender = document.getElementById('gender').value;
            if (gender.trim() === '') {
                document.getElementById('gender-error').textContent = 'Seleccione su género';
                isValid = false;
            } else {
                document.getElementById('gender-error').textContent = '';
            }
            
           
            const terms = document.getElementById('terms').checked;
            if (!terms) {
                document.getElementById('terms-error').textContent = 'Debe aceptar los términos y condiciones';
                isValid = false;
            } else {
                document.getElementById('terms-error').textContent = '';
            }
            
            if (isValid) {
                document.getElementById('successMessage').style.display = 'block';
                setTimeout(() => {
                    this.reset();
                    document.getElementById('successMessage').style.display = 'none';
                }, 3000);
            }
        });