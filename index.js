export default {
  baseUrl: "https://example.com",

  async search(query) {
    return [];
  },

  async browse() {
    return [];
  },

  async details(url) {
    return {
      title: "",
      description: "",
      episodes: []
    };
  },

  async episode(url) {
    return {
      magnets: []
    };
  }
};
