import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Cấu hình kết nối Firebase của bạn
const firebaseConfig = {
  apiKey: "AIzaSyB4lH127C6-dS6A6tZNEFr3qeCSrpLpIjg",
  authDomain: "smart-meal-planner-f06b4.firebaseapp.com",
  projectId: "smart-meal-planner-f06b4",
  storageBucket: "smart-meal-planner-f06b4.firebasestorage.app",
  messagingSenderId: "128292221721",
  appId: "1:128292221721:web:32f970c9df8b7675a34b88"
};

// Khởi tạo ứng dụng Firebase
const app = initializeApp(firebaseConfig);

// Khởi tạo dịch vụ Xác thực (Authentication)
export const auth = getAuth(app);

// Khởi tạo nhà cung cấp dịch vụ đăng nhập Google
export const provider = new GoogleAuthProvider();