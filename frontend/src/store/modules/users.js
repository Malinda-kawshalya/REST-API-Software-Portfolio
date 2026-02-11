export default {
  namespaced: true,
  
  state: {
    users: [],
    currentUser: null,
    loading: false,
    error: null
  },
  
  mutations: {
    SET_USERS(state, users) {
      state.users = users
    },
    
    SET_CURRENT_USER(state, user) {
      state.currentUser = user
    },
    
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    
    SET_ERROR(state, error) {
      state.error = error
    }
  },
  
  actions: {
    // User actions will be implemented as needed
  }
}
