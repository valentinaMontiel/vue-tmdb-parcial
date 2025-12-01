<script setup>
import Card from '@/components/Card.vue'
import { ref, onMounted, onUnmounted } from 'vue'

const peliculas = ref([])
const loading = ref(true)
const error = ref('')
const query = ref('')
const genre = ref('')
const generos = ref([])

const favoritos = ref(JSON.parse(localStorage.getItem('favoritos') || '[]'))

function cargarFavoritos() {
  favoritos.value = JSON.parse(localStorage.getItem('favoritos') || '[]')
}

const API_KEY =
  '71dc62228eef5926671e1d013425edfa'

onMounted(async () => {
  try {
    const res = await fetch('https://api.themoviedb.org/3/genre/movie/list?language=en-US', {
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer ' + API_KEY,
      },
    })
    const data = await res.json()
    generos.value = data.genres
  } catch {}
})

async function cargarPeliculas() {
  loading.value = true
  error.value = ''

  let url = ''
  if (query.value) {
    url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query.value)}&language=es-ES&page=1`
  } else {
    url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=es-ES&sort_by=popularity.desc&include_adult=false&page=1`
    if (genre.value) url += `&with_genres=${genre.value}`
  }

  try {
    const res = await fetch(url)
    let data = await res.json()
    let results = data.results || []

    if (query.value && genre.value) {
      results = results.filter(p => p.genre_ids.includes(Number(genre.value)))
    }

    peliculas.value = results
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}


onMounted(() => {
  window.addEventListener("favoritos-actualizados", cargarFavoritos)
})

onUnmounted(() => {
  window.removeEventListener("favoritos-actualizados", cargarFavoritos)
})

onMounted(cargarPeliculas)
</script>

<template>
  <div class="home-container">
    <div class="search-filters d-flex mb-4 gap-3">
      <div class="d-flex flex-grow-1 col-6 align-items-center">
        <span class="px-2">Buscar:</span>
        <input
          v-model="query"
          type="text"
          class="form-control flex-grow-1 bg-dark text-light "
        />
      </div>
      <select v-model="genre" class="form-select bg-dark text-light">
        <option value="">Todos los géneros</option>
        <option v-for="g in generos" :key="g.id" :value="g.id">{{ g.name }}</option>
      </select>
      <button class="btn btn-secondary" @click="cargarPeliculas">Buscar</button>
    </div>

    <div class="row d-flex justify-content-center">
      <div class="col-10 col-md-4 col-lg-3 mb-3" v-for="pelicula in peliculas" :key="pelicula.id">
        <Card
          :imagen="pelicula.poster_path"
          :titulo="pelicula.title"
          :pelicula="pelicula"
          @favorito-cambiado="actualizarFavoritos"
        />
        <RouterLink :to="'/detalle/' + pelicula.id" class="btn btn-md btn-outline-secondary mt-1">
          Ver más
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  background-color: #1e1e2f;
  min-height: 100vh;
  padding: 2rem;
  color: #fff;
}

.search-filters {
  margin-bottom: 2rem;
}

.row {
  gap: 1rem;
}

@media (min-width: 768px) and (max-width: 1023px) {
  .col-md-4 {
    flex: 0 0 33.3333%;
    max-width: 33.3333%;
  }
}
</style>