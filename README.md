# Setup
1. console.firebase.google.com > Add project > add a Web app. Paste its config into `config.js`.
2. Authentication > Sign-in method > enable Email/Password. Users > Add user (your email, a strong password). Copy the User UID.
3. Firestore Database > Create (production mode). Rules: paste `firestore.rules`, put your UID, Publish.
4. web3forms.com > enter your Gmail > copy the access key from the mail into `WEB3FORMS_KEY` in `config.js`.
5. Push this folder to a GitHub repo, then vercel.com > Add New Project > import it > Deploy (no build command).
6. Open `your-site.vercel.app/admin.html`, sign in, press **Save changes** once.

New resume: replace `resume.pdf` in GitHub. New photo: replace `photo.jpg`.
