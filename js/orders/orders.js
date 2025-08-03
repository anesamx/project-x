import { app } from '../../firebase.js';
import { getFirestore, collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

document.addEventListener('DOMContentLoaded', async () => {
    const db = getFirestore(app);
    const productsList = document.getElementById('products-list');

    if (!productsList) {
        console.error('Products list container not found!');
        return;
    }

    try {
        const querySnapshot = await getDocs(collection(db, 'products'));

        if (querySnapshot.empty) {
            productsList.innerHTML = '<p>No products available.</p>';
            return;
        }

        querySnapshot.forEach((doc) => {
            const product = doc.data();
            const productElement = document.createElement('div');
            productElement.classList.add('product-item'); // Optional: for styling

            productElement.innerHTML = `
                <h2>${product.name}</h2>
                <p>${product.description}</p>
                <p>Price: $${product.price.toFixed(2)}</p>
                <p>Stock: ${product.stock}</p>
                ${product.imageUrl ? `<img src="${product.imageUrl}" alt="${product.name}" width="100">` : ''}
                <button class="order-button" data-product-id="${doc.id}">Order</button>
                <hr>
            `;
            productsList.appendChild(productElement);
        });

        // Add event listeners to order buttons
        const orderButtons = document.querySelectorAll('.order-button');
        orderButtons.forEach(button => {
            button.addEventListener('click', async () => {
                const productId = button.dataset.productId;
                const auth = getAuth(app);

                onAuthStateChanged(auth, async (user) => {
                    if (user) {
                        // User is signed in, place the order
                        try {
                            await addDoc(collection(db, 'orders'), {
                                userId: user.uid,
                                productId: productId,
                                orderDate: serverTimestamp(),
                                status: 'pending' // Initial status
                            });
                            console.log('Order placed successfully for product:', productId);
                        } catch (error) {
                            console.error('Error placing order:', error);
                        }
                    } else {
                        // User is signed out, prompt to login or signup
                        console.log('User not logged in. Please login or signup to place an order.');
                        // Optionally, redirect to login/signup page
                    }
                });
            });
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        productsList.innerHTML = '<p>Error loading products.</p>';
    }
});
