import { app } from '../../firebase.js';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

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
    } catch (error) {
        console.error('Error fetching products:', error);
        productsList.innerHTML = '<p>Error loading products.</p>';
    }
});
