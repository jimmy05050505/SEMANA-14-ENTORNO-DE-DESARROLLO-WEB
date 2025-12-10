 document.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', () => {
                
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
            
                button.classList.add('active');
                
                const category = button.getAttribute('data-category');
                const products = document.querySelectorAll('.product-card');
                
                products.forEach(product => {
                    if (category === 'all' || product.getAttribute('data-category') === category) {
                        product.style.display = 'block';
                    } else {
                        product.style.display = 'none';
                    }
                });
            });
        });
        
        
        let cartCount = 0;
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', () => {
                cartCount++;
                document.querySelector('.cart-count').textContent = cartCount;
                
            
                button.textContent = '✓ Añadido';
                button.style.backgroundColor = '#4CAF50';
                
                setTimeout(() => {
                    button.textContent = 'Añadir al Carrito';
                    button.style.backgroundColor = '#007bff';
                }, 2000);
            });
        });