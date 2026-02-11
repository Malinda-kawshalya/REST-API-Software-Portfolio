import postService from '../../services/postService'

export default {
  namespaced: true,
  
  state: {
    posts: [],
    currentPost: null,
    loading: false,
    error: null
  },
  
  getters: {
    allPosts: state => state.posts,
    currentPost: state => state.currentPost
  },
  
  mutations: {
    SET_POSTS(state, posts) {
      state.posts = posts
    },
    
    SET_CURRENT_POST(state, post) {
      state.currentPost = post
    },
    
    ADD_POST(state, post) {
      state.posts.unshift(post)
    },
    
    UPDATE_POST(state, updatedPost) {
      const index = state.posts.findIndex(p => p.id === updatedPost.id)
      if (index !== -1) {
        state.posts.splice(index, 1, updatedPost)
      }
    },
    
    DELETE_POST(state, postId) {
      state.posts = state.posts.filter(p => p.id !== postId)
    },
    
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    
    SET_ERROR(state, error) {
      state.error = error
    }
  },
  
  actions: {
    async fetchPosts({ commit }, params) {
      try {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        
        const response = await postService.getPosts(params)
        commit('SET_POSTS', response.data)
        
        return response
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.error || 'Failed to fetch posts')
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async fetchPost({ commit }, postId) {
      try {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        
        const response = await postService.getPost(postId)
        commit('SET_CURRENT_POST', response.data)
        
        return response
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.error || 'Failed to fetch post')
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async createPost({ commit }, postData) {
      try {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        
        const response = await postService.createPost(postData)
        commit('ADD_POST', response.data)
        
        return response
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.error || 'Failed to create post')
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async updatePost({ commit }, { postId, postData }) {
      try {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        
        const response = await postService.updatePost(postId, postData)
        commit('UPDATE_POST', response.data)
        
        return response
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.error || 'Failed to update post')
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async deletePost({ commit }, postId) {
      try {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        
        await postService.deletePost(postId)
        commit('DELETE_POST', postId)
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.error || 'Failed to delete post')
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    }
  }
}
