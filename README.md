# 📝 Post Paylaş

Post oluşturma, düzenleme ve silme işlemlerini destekleyen, Redux ile state yönetimi sağlanan full-stack bir web uygulaması.

---

## 📸 Ekran Görüntüleri

![](./post.gif)

---


## 🚀 Özellikler

- ✍️ Post oluşturma
- 🔄 Post güncelleme
- 🗑️ Post silme
- 🔍 Post arama
- 🔐 Kullanıcı kimlik doğrulama (JWT)
- 🏪 Redux ile global state yönetimi
- 🔔 Toast bildirimleri
- 📅 Tarih gösterimi

---

## 🛠️ Kullanılan Teknolojiler

### Frontend
| Teknoloji | Versiyon |
|-----------|----------|
| React | ^19.1.1 |
| React Router DOM | ^7.9.3 |
| Redux + Redux Thunk | ^4.2.1 / ^2.4.2 |
| React Redux | ^9.2.0 |
| Axios | ^1.12.2 |
| Tailwind CSS | ^3.4.17 |
| React Toastify | ^11.0.5 |
| React Icons | ^5.5.0 |

### Backend
| Teknoloji | Versiyon |
|-----------|----------|
| Express | ^4.18.2 |
| MongoDB / Mongoose | ^6.6.5 |
| JSON Web Token | ^8.5.1 |
| bcrypt | ^5.1.0 |
| dotenv | ^16.0.3 |
| CORS | ^2.8.5 |
| body-parser | ^1.20.1 |

---

## 📁 Proje Yapısı

```
post-paylas/
├── client/                  # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Navbar/
│       │   ├── PostCard/
│       │   └── PostForm/
│       ├── pages/
│       │   ├── Home/
│       │   ├── Login/
│       │   └── Register/
│       ├── redux/
│       │   ├── store.js
│       │   ├── actions/
│       │   └── reducers/
│       └── App.js
└── server/                  # Express backend
    ├── models/
    ├── routes/
    ├── middleware/
    └── index.js
```

---

## ⚙️ Kurulum

### Gereksinimler

- Node.js (v18+)
- MongoDB

### 1. Repoyu Klonla

```bash
git clone https://github.com/kullanici-adi/post-paylas.git
cd post-paylas
```

### 2. Backend Kurulumu

```bash
cd server
npm install
```

`.env` dosyası oluştur:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/post-paylas
JWT_SECRET=gizli_anahtar_buraya
```

Sunucuyu başlat:

```bash
npm start
```

### 3. Frontend Kurulumu

```bash
cd client
npm install
npm start
```

Uygulama `http://localhost:3000` adresinde çalışmaya başlayacaktır.

---

## 🔗 API Endpointleri

### Auth
| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | `/api/auth/register` | Kullanıcı kaydı |
| POST | `/api/auth/login` | Kullanıcı girişi |

### Posts
| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/api/posts` | Tüm postları getir |
| GET | `/api/posts/:id` | Tek post getir |
| POST | `/api/posts` | Yeni post oluştur |
| PUT | `/api/posts/:id` | Post güncelle |
| DELETE | `/api/posts/:id` | Post sil |

---





## 🤝 Katkıda Bulunma

1. Bu repoyu fork edin
2. Yeni bir branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`)
4. Branch'i push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request açın

---

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

