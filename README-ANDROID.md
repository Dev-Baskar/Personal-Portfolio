# Baskar Portfolio — Android app

This branch packages the existing portfolio website as an Android application with Capacitor. The original HTML, CSS, JavaScript, images, icons and resume remain the app's content.

## App identity

- Display name: Baskar Portfolio
- Android application ID: `com.baskar.portfolio`
- Build system: Capacitor 7 / Android Gradle
- Website source: `index.html`, `style.css`, `script.js`, and `src/`

## Automated builds

Every push to `android-app`, or a manual run from **Actions → Build Android App → Run workflow**, builds:

- `app-debug.apk`: installable test APK.
- `app-release.aab`: unsigned release bundle output.
- `android-studio-project.zip`: generated native Android Studio project plus the web assets.

Download these from the workflow run's **Artifacts** section.

## Open in Android Studio

1. Download and extract `android-studio-project.zip`.
2. Open the extracted `android` folder in Android Studio.
3. Allow Gradle sync to finish.
4. Connect an Android device with USB debugging enabled, or start an emulator.
5. Run the app from Android Studio.

## Install the test APK

Download `app-debug.apk` from the Actions artifact, transfer it to your Android phone, and open it. Android may ask you to allow installation from that source.

## Play Store release

The generated AAB is not signed for publishing. A Play Store release requires a private upload keystore and signing configuration. Keep the keystore and passwords private; they should be configured as GitHub Actions secrets, never committed to this repository.

## Notes

- Portfolio pages and bundled images are packaged locally in the app.
- Contact form submission and external links require an internet connection.
- This setup does not change the original `main` branch.
