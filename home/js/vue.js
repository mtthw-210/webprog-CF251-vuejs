
const app = Vue.createApp({
  data() {
    return {
      // Original Vue Example
      message: "CSS and Javascript in their own folders/files",

      // Vue v-for Food Gallery
      manyFoods: [
        { name: 'Burrito', url: 'burito.jpg' },
        { name: 'Salad', url: 'salad.jpg' },
        { name: 'Cake', url: 'cake.jpg' },
        { name: 'Soup', url: 'soup.jpg' },
        { name: 'Fish', url: 'fish.jpg' },
        { name: 'Pizza', url: 'pizza.jpg' },
        { name: 'Rice', url: 'rice.jpg' }
      ]
    };
  }
});

app.mount('#app');
