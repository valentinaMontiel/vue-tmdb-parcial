<script setup>
import { ref, watchEffect, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  titulo: String,
  imagen: String,
  pelicula: Object,
})

const favoritos = ref(JSON.parse(localStorage.getItem('favoritos') || '[]'))

function cargarFavoritos() {
  favoritos.value = JSON.parse(localStorage.getItem('favoritos') || '[]')
}

function toggleFavorito() {
  if (!props.pelicula) return

  const index = favoritos.value.findIndex(f => f.id === props.pelicula.id)

  if (index >= 0) {
    favoritos.value.splice(index, 1)
  } else {
    favoritos.value.push(props.pelicula)
  }

  localStorage.setItem('favoritos', JSON.stringify(favoritos.value))

  window.dispatchEvent(new Event("favoritos-actualizados"))
}

const estaEnFavoritos = computed(() =>
  favoritos.value.some(f => f.id === props.pelicula.id)
)

onMounted(() => {
  window.addEventListener("favoritos-actualizados", cargarFavoritos)
})

onUnmounted(() => {
  window.removeEventListener("favoritos-actualizados", cargarFavoritos)
})

watchEffect(() => {
  favoritos.value = JSON.parse(localStorage.getItem('favoritos') || '[]')
})
</script>


<template>
  <div class="card position-relative">
    <img
      v-if="imagen"
      :src="'https://image.tmdb.org/t/p/w500' + imagen"
      class="card-img-top"
      :alt="titulo"
    />

    <div class="card-body">
      <h5 class="card-title">{{ titulo }}</h5>
    </div>

    <button @click="toggleFavorito" class="btn-fav">
      <span v-if="estaEnFavoritos">❤️</span>
      <span v-else>🤍</span>
    </button>
  </div>
</template>

<style scoped>
.card {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  background-color: #2c2c3c;
  transition: transform 0.2s;
}
.card:hover {
  transform: translateY(-5px);
}

.btn-fav {
  position: absolute;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  outline: none;
}
</style>
