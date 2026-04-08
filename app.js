import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

// 🔥 Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDvqsVyQwFCUM2W2DyZdnk2JoVUCeTdsnI",
  authDomain: "laos-mini-shop.firebaseapp.com",
  projectId: "laos-mini-shop",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// =======================
// 🔐 LOGIN
// =======================
window.login = function () {
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value.trim();

  if (!email || !password) {
    alert("ກະລຸນາປ້ອນ Email ແລະ Password");
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Login ສຳເລັດ 🔥");
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert(error.message);
    });
};

// =======================
// 🆕 REGISTER
// =======================
window.register = function () {
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value.trim();

  if (!email.includes("@")) {
    alert("Email ບໍ່ຖືກຕ້ອງ");
    return;
  }

  if (password.length < 8) {
    alert("Password ຕ້ອງ 8 ໂຕຂຶ້ນໄປ");
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("ສ້າງບັນຊີສຳເລັດ 🎉");

      document.getElementById("email").value = "";
      document.getElementById("password").value = "";
    })
    .catch((error) => {
      alert(error.message);
    });
};

// =======================
// 🔒 CHECK LOGIN + SHOW USER
// =======================
onAuthStateChanged(auth, (user) => {
  const url = window.location.href;

  // ❌ ยังไม่ login → ไป login
  if (!user && !url.includes("login.html")) {
    window.location.href = "login.html";
  }

  // ✅ login แล้ว → ห้ามอยู่หน้า login
  if (user && url.includes("login.html")) {
    window.location.href = "index.html";
  }

  // 👤 แสดง user (ถ้ามี element)
  if (user) {
    const el = document.getElementById("userName");
    if (el) {
      el.innerText = "👤 " + user.email;
    }
  }
});

// =======================
// 🚪 LOGOUT
// =======================
window.logout = function () {
  signOut(auth)
    .then(() => {
      alert("Logout ສຳເລັດ");
      window.location.href = "login.html";
    })
    .catch((error) => {
      alert(error.message);
    });
};