# **App Name**: Vynesto

## Core Features:

- User Authentication & Profile: Allows students to register and log in via email/password or phone OTP. Student profiles, including id, name, email, phone, institution, course, year, points_balance, wallet_balance, and verified_status, are stored and managed securely in Firestore.
- Housing Search & Booking: Students can search, filter, and view properties. The module supports a booking workflow with M-Pesa payment integration and tracks booking statuses and rewards points in Firestore.
- Shopping & Order Management: Enables students to browse products, add them to a cart, and complete purchases via M-Pesa. Order details and vendor information are stored and tracked in Firestore.
- Points & Rewards Tracking: Automatically awards points for specific actions like successful bookings or purchases. Students can view their accumulated points and rank on a leaderboard, managed through Firestore.
- SOS Emergency Alert System: Provides an instant SOS alert functionality where students can trigger an emergency notification, sharing their GPS location. Alerts are managed using Firebase Realtime Database and Cloud Messaging to notify administrators.
- AI Study Companion Tool: An AI tool designed to assist students by generating personalized study tips, summarizing complex academic texts, or creating tailored practice questions relevant to their courses.
- User Profile & Balances: Students can access their personalized dashboard to view their profile details, points balance, and wallet balance. Security rules ensure students can only read and write their own data.

## Style Guidelines:

- Primary color: A vibrant yet calming shade of purplish-blue (#6633CC), symbolizing innovation and trust, providing a solid foundation for interactive elements and branding.
- Background color: A very light, desaturated purplish-gray (#F9F6FC), offering a clean and modern canvas that minimizes eye strain and highlights content.
- Accent color: A dynamic, deep blue (#0A59CC) chosen for its strong contrast, to be used sparingly for calls-to-action, highlights, and important notifications, ensuring visual prominence.
- Headline font: 'Space Grotesk' (sans-serif) for its modern, slightly techy feel, suitable for headlines and short impactful statements. Body font: 'Inter' (sans-serif) for its neutrality, readability, and versatility across various content types, ensuring a seamless user experience.
- Utilize a consistent set of clean, minimalist line icons with a rounded aesthetic. Icons should be easily recognizable and enhance navigation without visual clutter, reinforcing the app's modern and efficient design.
- Implement a mobile-first responsive design strategy with clear hierarchical organization of information. Prioritize generous spacing and card-based layouts to ensure content legibility and easy interaction on smaller screens, while adapting fluidly to larger displays.
- Incorporate subtle, quick, and smooth transition animations for screen changes and UI element interactions. This includes delicate hover effects, soft loading indicators, and tactile feedback animations for button presses, improving perceived performance and user engagement.