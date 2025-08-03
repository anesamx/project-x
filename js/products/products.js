import { app } from '../../firebase.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

document.addEventListener('DOMContentLoaded', () => {
  const productForm = document.getElementById('productForm');
  const nameInput = document.getElementById('name');
  const descriptionInput = document.getElementById('description');
  const priceInput = document.getElementById('price');
  const imageUrlInput = document.getElementById('imageUrl');
  const stockInput = document.getElementById('stock');

  productForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = nameInput.value;
    const description = descriptionInput.value;
    const price = parseFloat(priceInput.value); // Convert price to a number
    const imageUrl = imageUrlInput.value;
    const stock = parseInt(stockInput.value, 10); // Convert stock to an integer

    const db = getFirestore(app);

    try {
      await addDoc(collection(db, 'products'), {
        name: name,
        description: description,
        price: price,
        imageUrl: imageUrl,
        stock: stock,
        createdAt: serverTimestamp()
      });
      console.log('Product added successfully!');
      productForm.reset(); // Clear the form after submission
    } catch (error) {
      console.error('Error adding product: ', error);
    }
  });
});