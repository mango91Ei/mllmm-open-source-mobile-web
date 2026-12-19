import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  let savedToken = ''
  let savedInfo = {}
  try {
    savedToken = localStorage.getItem('token') || ''
  } catch (e) {
    /* ignore */
  }
  try {
    savedInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
  } catch (e) {
    /* ignore */
  }

  const token = ref(savedToken)
  const userInfo = ref(savedInfo)
  const isLoggedIn = computed(() => !!token.value)

  function setToken(newToken) {
    token.value = newToken
    try {
      localStorage.setItem('token', newToken)
    } catch (e) {
      /* ignore */
    }
  }

  function setUserInfo(info) {
    userInfo.value = info
    try {
      localStorage.setItem('userInfo', JSON.stringify(info))
    } catch (e) {
      /* ignore */
    }
  }

  function logout() {
    token.value = ''
    userInfo.value = {}
    try {
      localStorage.removeItem('token')
      localStorage.removeItem('userInfo')
    } catch (e) {
      /* ignore */
    }
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    setToken,
    setUserInfo,
    logout,
  }
})
