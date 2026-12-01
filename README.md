# Channa Zorin AI - Mobile App (v4 6-Digit PIN Lock + Forgot PIN)

Flow: Email & Password setup -> 6-digit PIN setup & confirm -> strict 6-digit PIN required on every entry -> Forgot PIN recovery by verifying saved Email & Password and setting a new 6-digit PIN.

## GitHub Push & APK Build

1. Create a repository on GitHub.
2. Extract the zip and run:
   git init
   git add .
   git commit -m "Add Channa Zorin AI mobile app with 6-digit PIN lock and Forgot PIN"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
   git push -u origin main
3. Open GitHub Actions to download `channa-zorin-gemini-apk` (`app-debug.apk`).
