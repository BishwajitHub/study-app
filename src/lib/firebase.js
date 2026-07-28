import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: 'AIzaSyDvHBbjZ_2tEmdMq18V71Qpt33RWer-Spw',
  authDomain: 'study-app-6a97c.firebaseapp.com',
  projectId: 'study-app-6a97c',
  storageBucket: 'study-app-6a97c.firebasestorage.app',
  messagingSenderId: '198905400125',
  appId: '1:198905400125:web:9018d566b53ef73a67d354',
  databaseURL: 'https://study-app-6a97c-default-rtdb.firebaseio.com',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getDatabase(app)