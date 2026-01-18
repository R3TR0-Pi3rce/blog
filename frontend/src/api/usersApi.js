import api from "./axios";

export const getUserProfile = (username) =>
  api.get(`/users/${username}`);

export const getUserPosts = (username) =>
  api.get(`/users/${username}/posts`);
