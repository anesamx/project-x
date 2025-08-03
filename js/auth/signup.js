import { app } from '../../firebase.js';

import { getFirestore, collection, addDoc, serverTimestamp, onSnapshot } from 'firebase/firestore';
document.addEventListener('DOMContentLoaded', () => {
 
  const signupForm = document.querySelector('form');
  const emailInput = document.getElementById('email');
  const usernameInput = document.getElementById('username');


  // Add event listener for form submission
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent the default form submission

    // Get email and username values
    const email = emailInput.value;
    const username = usernameInput.value;

    const db = getFirestore(app);
    addDoc(collection(db, 'users'), {
      email: email,
      username: username,
      createdAt: serverTimestamp()    })
    .catch((error) => {
      console.error("Error adding document: ", error);
      });
  });

  // Add a listener to the 'users' collection
  const db = getFirestore(app);
  onSnapshot(collection(db, 'users'), (snapshot) => {
    snapshot.docChanges().forEach((change) => {
      if (change.type === 'added') {
        console.log('New user: ', change.doc.data());
      }
      // You can add cases for 'modified' and 'removed' as well
    });
  });
});
