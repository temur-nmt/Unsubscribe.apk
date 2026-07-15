# Unsubscribe.apk – The Dark Pattern Challenge

An educational mobile game that visualizes the frustrating and manipulative tactics (Dark Patterns) companies use to prevent users from canceling subscriptions. Players must navigate a labyrinthine cancellation process designed to force them into giving up through confusion, frustration, and artificial hurdles.

## Project Goal

This project serves to raise awareness of Dark Patterns in user interface design. It simulates a "worst-case" cancellation flow to demonstrate the psychological mechanisms behind these manipulative designs to developers, designers, and users.

## Generative Artificial Intelligence Usage Declaration

In this project generative artificial intelligence was used to support the developers in the implementation by generating code for repetetive/time consuming tasks.

Generative AI was used to:

* create the static pages inside the `(account-settings)` folder. These pages are dead-ends meant to disorient the user. These pages are where the user might look first, so it was important for us to make this section of the settings _seem_ important. Since the overall pages are just static Views with no inherent, logic generative AI was used to speedup the development process.

* create styling for the pages. A lot of styling was necessary in order to make the pages look authentic and modern. AI was used to speedup the creation of classes for Buttons, Containers and overall colour scheme.

* create content on pages. A lot of pages feature nonsensical text. Fine prints about data privacy. Fake addresses and phone numbers. Generative AI was used to save time coming up with the usual texts which you expect to see on these pages.

**Concerete Documentation of when which model was used can be found in the `aiusage.txt`**

---

## Technical Prerequisites

**IMPORTANT:** For optimal performance and rendering, it is highly recommended to enable hardware acceleration in the Android Emulator.

**Recommended Emulator Configuration:**

* **Device:** Google Pixel 9
* **API Level:** 35
* **Android Version:** Android 15 (VanillaIceCream)
* **System Image:** Google Play Intel x86_64 Atom System Image

## Setup & Quickstart

**Prerequisites:**

1. Android Studio is installed and an emulator device is configured (see above).
2. The repository has been cloned locally.

**Steps:**

1. Open a terminal and navigate to the project directory:
   `cd unsubscribe_exe` *(adjust directory name if different)*
2. Install dependencies:
   `npm install`
3. Start the Android Emulator via Android Studio.
4. Start the Expo development server:
   `npm run start`
5. Press `a` in the terminal to launch the app on the running emulator.

## Tech Stack & Libraries

* **React Native / Expo:** Framework for cross-platform mobile development.
* **Expo Router:** File-based routing for React Native.
* **react-native-otp-entry:** Component for the OTP input.
* **react-native-toast-message:** Library for simulated SMS notifications.
* **react-native-confetti-cannon:** Confetti effect for the info screens.

## Project Structure

```
unsubscribe_exe/
├─ src/
│  ├─ app/
│  │  ├─ (cancel-subscription)/
│  │  │  ├─ ...
│  │  │  └─ cancel-subscription.tsx         # page where levels 2-5 are
│  │  ├─ (dead-end)/
│  │  │  ├─ (account-settings)/             # dead end account settings pages
│  │  │  └─ [deadend.tsx]                   # dynamic route for generic dead end
│  │  ├─ (subpages)/
│  │  │  ├─ account.tsx                     # account settings page
│  │  │  └─ manage-service-agreement.tsx    # page where you clear level 1
│  │  ├─ (tabs)/                            # folder for navigation bar
│  │  └─ _layout.tsx                        # defines overall UI structure
│  ├─ components/
│  │  ├─ CancelSubscriptionPage.tsx         # page where you cancel the subscription
│  │  ├─ DarkPatternInfo.tsx                # info panel for dark patterns
│  │  ├─ level-2                            # folder for all level 2 components
│  │  └─ level-3
│  ├─ styles/
│  │  └─ global.ts                          # global stylesheet
│  ├─ utils/                                # utility functions
│  └─ ...
└─ README.md
```