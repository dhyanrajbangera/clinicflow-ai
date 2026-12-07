const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#form-success').hidden = false;
  event.currentTarget.reset();
});

const signInDialog = document.querySelector('#signin-dialog');
const signInStatus = document.querySelector('#signin-status');
const googleButton = document.querySelector('#google-signin-button');
const signInClientId = '259098567262-u4qhvb053ksijge41knih6cervmeqj5k.apps.googleusercontent.com';

document.querySelector('#open-signin').addEventListener('click', () => signInDialog.showModal());
document.querySelector('#close-signin').addEventListener('click', () => signInDialog.close());
signInDialog.addEventListener('click', (event) => {
  if (event.target === signInDialog) signInDialog.close();
});

function showGoogleProfile(response) {
  try {
    // Claims personalize this demo only. A backend must verify the JWT before
    // using it for authentication or authorization.
    const encodedClaims = response.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const claims = JSON.parse(decodeURIComponent(Array.from(atob(encodedClaims), (char) =>
      `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`
    ).join('')));
    document.querySelector('#profile-name').textContent = claims.name || 'Signed in with Google';
    document.querySelector('#profile-email').textContent = claims.email || '';
    const picture = document.querySelector('#profile-picture');
    if (claims.picture) { picture.src = claims.picture; picture.hidden = false; }
    else { picture.removeAttribute('src'); picture.hidden = true; }
    document.querySelector('#signin-profile').hidden = false;
    document.querySelector('#signout-button').hidden = false;
    googleButton.hidden = true;
    signInStatus.textContent = 'Signed in for this page session.';
  } catch {
    signInStatus.textContent = 'Google returned a response, but this demo could not display the profile.';
  }
}

document.querySelector('#signout-button').addEventListener('click', () => {
  if (window.google?.accounts?.id) window.google.accounts.id.disableAutoSelect();
  document.querySelector('#signin-profile').hidden = true;
  document.querySelector('#signout-button').hidden = true;
  googleButton.hidden = false;
  signInStatus.textContent = 'Signed out of this page session.';
});

function initializeGoogleSignIn() {
  if (!window.google?.accounts?.id) {
    signInStatus.textContent = 'Google sign-in could not load. Check your connection and try again.';
    return;
  }
  window.google.accounts.id.initialize({ client_id: signInClientId, callback: showGoogleProfile, auto_select: false });
  window.google.accounts.id.renderButton(googleButton, {
    type: 'standard', theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with', width: 300,
  });
}

const googleIdentityScript = document.createElement('script');
googleIdentityScript.src = 'https://accounts.google.com/gsi/client';
googleIdentityScript.async = true;
googleIdentityScript.defer = true;
googleIdentityScript.onload = initializeGoogleSignIn;
googleIdentityScript.onerror = () => { signInStatus.textContent = 'Google sign-in could not load. Check your connection and try again.'; };
document.head.append(googleIdentityScript);
