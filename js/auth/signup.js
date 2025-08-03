import { app } from '../../firebase.js';

import { getFirestore, collection, addDoc, serverTimestamp, onSnapshot, doc, setDoc } from 'firebase/firestore';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
document.addEventListener('DOMContentLoaded', () => {
  const auth = getAuth(app);
  const db = getFirestore(app);
 
  const signupForm = document.querySelector('form');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password'); // Get password input
  const usernameInput = document.getElementById('username');


  // Add event listener for form submission
  signupForm.addEventListener('submit', async (e) => { // Make the listener async
    e.preventDefault(); // Prevent the default form submission

    // Get email, password, and username values
    const email = emailInput.value;
    const password = passwordInput.value;
    const username = usernameInput.value;

 try {
      // Create user with email and password
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Set user data in Firestore with UID as document ID
      await setDoc(doc(db, 'users', user.uid), {
        email: email,
        username: username,
        createdAt: serverTimestamp()
      });
      console.log('User signed up and data added to Firestore:', user.uid);
 } catch (error) {
      console.error('Error signing up:', error.message);
 }
 });

  // Add a listener to the 'users' collection
  onSnapshot(collection(db, 'users'), (snapshot) => {
    snapshot.docChanges().forEach((change) => {
      if (change.type === 'added') {
        console.log('New user: ', change.doc.data());
      }
      // You can add cases for 'modified' and 'removed' as well
    });
  });
});
