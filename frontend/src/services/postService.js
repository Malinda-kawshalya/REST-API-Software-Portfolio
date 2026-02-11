import api from './api'

export default {
  getPosts(params) {
    return api.get('/posts', { params })
  },
  
  getPost(postId) {
    return api.get(`/posts/${postId}`)
  },
  
  createPost(postData) {
    return api.post('/posts', postData)
  },
  
  updatePost(postId, postData) {
    return api.put(`/posts/${postId}`, postData)
  },
  
  deletePost(postId) {
    return api.delete(`/posts/${postId}`)
  },
  
  likePost(postId) {
    return api.post(`/posts/${postId}/like`)
  },
  
  unlikePost(postId) {
    return api.delete(`/posts/${postId}/like`)
  },
  
  getPostLikes(postId) {
    return api.get(`/posts/${postId}/likes`)
  },
  
  getPostComments(postId) {
    return api.get(`/posts/${postId}/comments`)
  },
  
  createComment(postId, commentData) {
    return api.post(`/posts/${postId}/comments`, commentData)
  }
}
