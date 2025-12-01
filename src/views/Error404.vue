<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="notfound-container d-flex flex-column justify-content-center align-items-center bg-black">
    <h1>404</h1>
    <h2>Página no encontrada</h2>
    <p>Lo sentimos, la página que buscas no existe. ¿A dónde querés ir?</p>
    <div class="buttons mt-3">
      <RouterLink to="/" class="btn btn-secondary me-2">Home</RouterLink>
      <RouterLink to="/favoritos" class="btn btn-secondary">Favoritos</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.notfound-container {
  min-height: 80vh;
  color: #fff;
  text-align: center;
}

.notfound-container h1 {
  font-size: 6rem;
  margin-bottom: 1rem;
}

.notfound-container h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.notfound-container p {
  font-size: 1.2rem;
}

.btn {
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
}
</style>

