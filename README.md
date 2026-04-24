<div align="center" width="100%">
  <img src="./assets/appIcon.png" alt="App Icon" width="100" height="100"  />
</div>

<div align="center" width="100%">
    <h2>📝 Care Taker 🏠</h2>
    <p>CareTaker simplifies household management for residents of shared spaces. Seamlessly connect, organize tasks, and streamline shopping and cooking with recipe management.</p>
</div>

**Das Design der App wurde für Google Pixel 5 und Google Pixel 7pro optimiert und getestet. Da es sich um einen Prototypen handelt, kann es bei anderen Versionen zu abweichendem Design kommen.**

<p float="left">
  <img src="pictures/bild1.png" width="200" />
  <img src="pictures/bild2.png" width="200" />
  <img src="pictures/bild3.png" width="200" />
  <img src="pictures/bild4.png" width="200" />
</p>


## ✨ Features
**To explore all features of CareTaker take a look at the guide-file [Anleitung.md](Anleitung.md)**

**Task Management:**

- Easily create, assign, and track household tasks. 📋
- Collaborate with other residents for efficient task distribution. 👥

**Shopping List:**

- Build and share shopping lists seamlessly. 🛒
- Stay organized with real-time updates on needed items. 📲

**Recipe Management:**

- Browse and download recipes within the app. 🍲
- Add ingredients to your shopping list directly from recipes. 📝

**User-Friendly Interface:**

- Intuitive design for a hassle-free user experience. 🎨
- Effortlessly navigate through tasks, recipes, and shopping lists. 🚀


## 🔧 Setup
Setting up the development environment: https://reactnative.dev/docs/environment-setup?guide=native

**Youtube Video:** Full React Native Setup with Android Studio Emulator in VSCode: https://www.youtube.com/watch?v=oorfevovPWw
### For Android (🤖):
1. Android Studio: Make sure you have Android Studio installed for building and compiling Android apps.

2. Java Development Kit (JDK): Ensure you have JDK (version 8) installed.

### For iOS (🍏):
1. Xcode: Ensure Xcode is installed from the Mac App Store.
2. React Native Project Setup:

### ⚙️ React Native Project Setup:

- Clone Repository: Clone the project repository to your local machine.

- Node Modules: Navigate to the project directory in the terminal and run:

```bash
npm install
```
Now you're ready to build and run the React Native app on both Android and iOS platforms. You can use the appropriate commands for running on each platform:


## 🏗️ Build

for android:

```bash
cd android/
./gradlew assembleRelease
```

Output dir defaults to `yourProject/android/app/build/outputs/apk/release/app-release.apk`.

## 🗃️ Data Structure
### Table "todos":
```sql
ID INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT, isCompleted INTEGER, Category TEXT, Person TEXT, Description TEXT, Date TEXT
```
### Table "artikel":
```sql
ID INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT, Menge TEXT, Einheit TEXT
```
### Table "rezepte":
```sql
ID INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT, Description TEXT, Zutaten Text
```
### Table "einkaufszettel":
```sql
ID INTEGER PRIMARY KEY AUTOINCREMENT, ArtikelID INTEGER, isCompleted INTEGER
```
### Table "kochen":
```sql
ID INTEGER PRIMARY KEY AUTOINCREMENT, Date TEXT, RezeptID Integer
```
