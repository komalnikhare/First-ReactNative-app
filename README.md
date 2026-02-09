# Book Store 📚

A React Native Expo application for managing a book inventory with full CRUD operations.

## 📱 About

Book Store is a mobile application built with React Native and Expo that allows users to:
- View a list of books with details (title, author, price, cover image)
- Add new books to the inventory
- Edit existing book information
- Delete books from the collection
- Responsive design for iOS, Android, and Web platforms

## 🛠 Tech Stack

- **React Native** - Cross-platform mobile development framework
- **Expo** - Platform and toolchain for universal React applications
- **TypeScript** - Type-safe JavaScript
- **Axios** - HTTP client for API requests
- **Expo Splash Screen** - Custom splash screen configuration

## 🚀 Features

- ✅ **Book Listing** - Display books in a scrollable list format
- ✅ **Add Books** - Add new books with title, author, price, and cover image
- ✅ **Edit Books** - Update existing book information
- ✅ **Delete Books** - Remove books from the inventory
- ✅ **Modal Interface** - Clean modal for add/edit operations
- ✅ **Responsive Design** - Works on iOS, Android, and Web
- ✅ **TypeScript Support** - Type-safe codebase

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **yarn**
- **Expo Go** app on your device (for testing)
- **Expo CLI** (optional, for advanced usage)

## 🛠 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd book-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

## 📱 Running the App

### Using Expo Go (Recommended for Development)

1. Install the **Expo Go** app on your iOS or Android device
2. Run `npm start` to start the development server
3. Scan the QR code displayed in the terminal with Expo Go
4. The app will load on your device

### Running on Simulator/Emulator

```bash
# For iOS
npm run ios

# For Android
npm run android

# For Web
npm run web
```

### Physical Device (USB Debugging)

1. Enable USB debugging on your Android device
2. Connect your device via USB
3. Run `npm run android`

## 📁 Project Structure

```
book-store/
├── src/
│   ├── apiConfig/          # API configuration and functions
│   │   └── bookApi.ts      # Book-related API calls
│   ├── components/         # Reusable UI components
│   │   ├── BookCard.tsx    # Book display card component
│   │   └── AddButton.tsx   # Floating action button
│   ├── screens/            # Screen components
│   │   ├── HomeScreen.tsx  # Main book listing screen
│   │   └── AddBookScreen.tsx # Add/Edit book screen
│   └── assets/             # Static assets
├── assets/                 # App icons and images
│   ├── appicon.png         # App icon
│   └── favicon.png         # Web favicon
├── App.tsx                 # Main app component
├── app.json                # Expo configuration
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🔧 Configuration

### Environment Variables

If your app requires environment variables (API endpoints, keys, etc.), create a `.env` file:

```env
API_BASE_URL=https://your-api-endpoint.com
```

### Expo Configuration

The app configuration is in `app.json`:
- App name and version
- Icon and splash screen settings
- Platform-specific configurations (iOS, Android, Web)

## 📦 Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run in web browser

## 🔌 API Integration

The app is designed to work with a REST API for book management:

### API Endpoints Used:
- `GET /books` - Fetch all books
- `POST /books` - Create a new book
- `PUT /books/:id` - Update an existing book
- `DELETE /books/:id` - Delete a book

### Book Data Structure:
```typescript
interface Book {
  id: number;
  book_title: string;
  name_of_outher: string;
  price_of_book: number;
  cover: string; // URL to book cover image
}
```

## 🎨 Components Overview

### BookCard Component
- Displays book information (title, author, price, cover)
- Includes edit and delete action buttons
- Responsive design with proper spacing

### AddButton Component
- Floating action button for adding new books
- Positioned at the bottom-right of the screen
- Opens the add book modal

### HomeScreen Component
- Main screen with book list
- Handles CRUD operations
- Manages modal state for add/edit operations

## 🐛 Troubleshooting

### Common Issues:

1. **Metro bundler issues**
   ```bash
   npx expo start --clear
   ```

2. **Node modules issues**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **Expo Go connection issues**
   - Ensure your device and computer are on the same WiFi network
   - Try restarting the Expo development server

4. **TypeScript errors**
   - Check `tsconfig.json` for proper configuration
   - Ensure all imports are correctly typed

## 📱 Platform-Specific Notes

### iOS
- Requires Xcode for simulator testing
- iOS 11.0+ supported

### Android
- Android 5.0+ (API level 21+) supported
- Requires Android Studio for emulator testing

### Web
- Modern browsers supported
- Responsive design adapts to different screen sizes

## 🚀 Building for Production

### Expo Build Service

1. **Build for App Store/Play Store**
   ```bash
   npx expo build:android
   npx expo build:ios
   ```

2. **Build standalone app**
   ```bash
   npx expo build:android --type apk
   npx expo build:ios --type archive
   ```

### EAS Build (Recommended)

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Configure EAS**
   ```bash
   eas build:configure
   ```

3. **Build**
   ```bash
   eas build --platform android
   eas build --platform ios
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Search existing [GitHub Issues](../../issues)
3. Create a new issue with detailed information

## 🙏 Acknowledgments

- React Native team for the amazing framework
- Expo for the excellent development tools
- The open-source community for various packages and resources

---

**Happy Coding! 📚✨**
