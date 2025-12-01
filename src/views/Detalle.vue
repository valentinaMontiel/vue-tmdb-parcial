<script setup>
import { useRoute } from 'vue-router'
import { onMounted, ref, watch } from 'vue'

const route = useRoute()
const id = ref(route.params.id)
const pelicula = ref({})
const loading = ref(true)
const error = ref('')
const favoritos = ref([])

const API_KEY =
  'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MWRjNjIyMjhlZWY1OTI2NjcxZTFkMDEzNDI1ZWRmYSIsIm5iZiI6MTc2NDAwMzgwNy41NTgsInN1YiI6IjY5MjQ4ZmRmOGUwMDg4YzU3MzE0ZGE1MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.tHNCeS-thumQw45WbiHJDfx3uh3eOuSA4A9DdUFp0EI'

function fetchPelicula() {
  loading.value = true
  error.value = ''
  fetch('https://api.themoviedb.org/3/movie/' + id.value, {
    method: 'GET',
    headers: { accept: 'application/json', Authorization: 'Bearer ' + API_KEY },
  })
    .then((res) => res.json())
    .then((data) => {
      pelicula.value = data
    })
    .catch((err) => (error.value = err.message))
    .finally(() => (loading.value = false))
}


onMounted(() => {
  fetchPelicula()
})

watch(
  () => route.params.id,
  (newId) => {
    id.value = newId
    fetchPelicula()
  },
)
</script>

<template>
  <div class="detalle-container">
    <div v-if="loading" class="d-flex justify-content-center align-items-center">
      <div class="spinner-border text-light" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
    </div>
    <div v-else>
      <div v-if="error.length == 0" class="detalle-card">
         <RouterLink to="/" class="btn btn-secondary mt-3 mb-3">⬅ Volver</RouterLink>
        <div class="detalle-content">
          <div class="detalle-poster">
            <img
              v-if="pelicula.poster_path"
              :src="'https://image.tmdb.org/t/p/w500' + pelicula.poster_path"
              :alt="pelicula.title"
            />
          </div>
          <div class="detalle-info">
            <h2>{{ pelicula.title }} ({{ pelicula.release_date?.slice(0, 4) }})</h2>
            <p>{{ pelicula.overview }}</p>
            <p><strong>Géneros:</strong> {{ pelicula.genres?.map((g) => g.name).join(', ') }}</p>
            <p><strong>Rating: ⭐</strong> {{ pelicula.vote_average }} / 10</p>
            <span>Cantidad de votos: {{ pelicula.vote_count }}</span>
          </div>
        </div>
      </div>
      <div v-else>
        <h2>Error: {{ error }}</h2>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detalle-container {
  background-color: #1e1e2f;
  min-height: 85vh;
  padding: 2rem;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
}

.detalle-card {
  background-color: #2c2c3c;
  padding: 1.5rem;
  border-radius: 10px;
  width: 100%;
  max-width: 100%; 
}

.detalle-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
}

@media (min-width: 768px) {
  .detalle-content {
    flex-direction: row;
    gap: 2rem;
  }
  .detalle-poster {
    flex: 0 0 40%;
  }
  .detalle-poster img {
    width: 100%;
    border-radius: 10px;
  }
  .detalle-info {
    flex: 1;
    position: relative;
  }
}

@media (min-width: 768px) and (max-width: 1024px) {
  .detalle-card {
    width: 90%;
    max-width: 90%;
    font-size: 1.3rem;
  }
}

@media (min-width: 1025px) {
  .detalle-card {
    width: 60%;
    max-width: 60%;
  }
}
</style>
