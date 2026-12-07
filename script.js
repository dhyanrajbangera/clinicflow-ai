import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  browserLocalPersistence,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { firebaseConfig } from './firebase-config.js';

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#form-success').hidden = false;
  event.currentTarget.reset();
});

const signInDialog = document.querySelector('#signin-dialog');
const signInStatus = document.querySelector('#signin-status');
const googleButton = document.querySelector('#google-signin-button');
const navSignIn = document.querySelector('#open-signin');
const auth = getAuth(initializeApp(firebaseConfig));
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

navSignIn.addEventListener('click', () => signInDialog.showModal());
document.querySelector('#close-signin').addEventListener('click', () => signInDialog.close());
signInDialog.addEventListener('click', (event) => {
  if (event.target === signInDialog) signInDialog.close();
});

googleButton.addEventListener('click', async () => {
  googleButton.disabled = true;
  signInStatus.textContent = 'Connecting securely to Google…';
  try {
    await setPersistence(auth, browserLocalPersistence);
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    const messages = {
      'auth/popup-blocked': 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.',
      'auth/unauthorized-domain': 'This site is not authorized in Firebase Authentication yet.',
      'auth/operation-not-allowed': 'Google sign-in is not enabled in Firebase Authentication yet.',
      'auth/popup-closed-by-user': 'The sign-in window was closed before it finished.',
    };
    signInStatus.textContent = messages[error.code] || 'Google sign-in failed. Please try again.';
    googleButton.disabled = false;
  }
});

document.querySelector('#signout-button').addEventListener('click', async () => {
  try {
    await signOut(auth);
    signInStatus.textContent = 'You are signed out.';
  } catch {
    signInStatus.textContent = 'Could not sign out. Please try again.';
  }
});

onAuthStateChanged(auth, (user) => {
  const profile = document.querySelector('#signin-profile');
  const signOutButton = document.querySelector('#signout-button');
  const profilePicture = document.querySelector('#profile-picture');
  googleButton.hidden = Boolean(user);
  googleButton.disabled = false;
  navSignIn.textContent = user ? 'Account' : 'Sign in';
  profile.hidden = !user;
  signOutButton.hidden = !user;
  if (user) {
    document.querySelector('#profile-name').textContent = user.displayName || 'Signed in with Google';
    document.querySelector('#profile-email').textContent = user.email || '';
    if (user.photoURL) {
      profilePicture.src = user.photoURL;
      profilePicture.hidden = false;
    } else {
      profilePicture.removeAttribute('src');
      profilePicture.hidden = true;
    }
    signInStatus.textContent = 'You are signed in.';
  } else {
    signInStatus.textContent = '';
  }
});
