import { createStore } from 'vuex'
import auth from './modules/auth'
import posts from './modules/posts'
import users from './modules/users'

export default createStore({
  modules: {
    auth,
    posts,
    users
  }
})
