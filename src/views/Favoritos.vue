<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Card from '@/components/Card.vue'

const favoritos = ref([])

function cargarFavoritos() {
  favoritos.value = JSON.parse(localStorage.getItem('favoritos')) || []
}

onMounted(() => {
  cargarFavoritos()
  window.addEventListener("favoritos-actualizados", cargarFavoritos)
})

onUnmounted(() => {
  window.removeEventListener("favoritos-actualizados", cargarFavoritos)
})
</script>

<template>
  <div class="favoritos-container">
    <h2>Películas favoritas</h2>

    <div v-if="favoritos.length === 0">No hay favoritos aún.</div>

    <div class="row d-flex justify-content-center">
      <div
        class="col-10 col-md-4 col-lg-3 mb-3"
        v-for="pelicula in favoritos"
        :key="pelicula.id"
      >
        <Card
          :imagen="pelicula.poster_path"
          :titulo="pelicula.title"
          :pelicula="pelicula"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.favoritos-container {
  background-color: #1e1e2f;
  min-height: 100vh;
  padding: 2rem;
  color: #fff;
}

.row {
  gap: 1rem;
}
</style>
