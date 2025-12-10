document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            
            const name = document.getElementById('name').value;
            if (name.trim() === '' || name.length < 5) {
                document.getElementById('name-error').textContent = 'Por favor ingrese sus apellidos y nombres completos';
                isValid = false;
            } else {
                document.getElementById('name-error').textContent = '';
            }
            
            
            const email = document.getElementById('email').value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                document.getElementById('email-error').textContent = 'Por favor ingrese un correo electrónico válido';
                isValid = false;
            } else {
                document.getElementById('email-error').textContent = '';
            }
            
            
            const message = document.getElementById('message').value;
            if (message.trim() === '' || message.length < 10) {
                document.getElementById('message-error').textContent = 'Por favor ingrese un mensaje más detallado';
                isValid = false;
            } else {
                document.getElementById('message-error').textContent = '';
            }
            
            if (isValid) {
                alert('Gracias por su mensaje. Nos pondremos en contacto con usted pronto.');
                this.reset();
            }
        });