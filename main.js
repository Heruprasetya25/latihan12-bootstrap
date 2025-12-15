let cart = [];
        let total = 0;

        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', () => {
                const item = button.getAttribute('data-item');
                const price = parseInt(button.getAttribute('data-price'));
                cart.push(item);
                total += price;
                alert(`${item} ditambahkan ke keranjang!`);
            });
        });

        document.getElementById('orderForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const type = document.querySelector('input[name="type"]:checked').value;
            document.getElementById('items').value = cart.join(', ');
            document.getElementById('total').value = `Rp ${total.toLocaleString()}`;
            // Simulasi kirim pesanan (ganti dengan AJAX untuk backend)
            alert(`Pesanan untuk ${name} (${type}) dikirim! Total: Rp ${total.toLocaleString()}`);
            cart = [];
            total = 0;
            bootstrap.Modal.getInstance(document.getElementById('orderModal')).hide();
        });
