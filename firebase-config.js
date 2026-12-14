// Firebase 설정값 (payment-reservation-waiting 프로젝트)
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBwHguhu7q2hnVM47ZvhHGS97y9s4K-mik",
  authDomain: "payment-reservation-waiting.firebaseapp.com",
  databaseURL: "https://payment-reservation-waiting-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "payment-reservation-waiting",
  storageBucket: "payment-reservation-waiting.firebasestorage.app",
  messagingSenderId: "696770470214",
  appId: "1:696770470214:web:68138262794c22a3ec0547"
};

// 부속실 화면을 여는 PIN (부속실만 아는 숫자로 바꾸세요)
window.DESK_PIN = '0000';

// 휴대폰 푸시 알림 (화면이 꺼져 있어도 알림) — 안내서대로 3칸을 채우세요. 비워 두면 푸시 없이 동작합니다.
window.PUSH = {
  vapidKey: "BLhSdRYuOKZUcpF7x8aQVRFTQlJaVMrUtkeb14d8EDU7CHVrA2s39MUjERGl-Te1Ns0TR7XhDa6tJc1uhDwNKNw",  // Firebase > 프로젝트 설정 > 클라우드 메시징 > 웹 푸시 인증서의 '키 쌍'
  url: "https://gyeoljae-push.hisosman2.workers.dev/",       // Cloudflare 발송 서버 주소 (예: https://gyeoljae-push.아이디.workers.dev)
  key: "gyeoljae2026push"        // Cloudflare에 SEND_KEY로 넣은 값과 똑같이
};
