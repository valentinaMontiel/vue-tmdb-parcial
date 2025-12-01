<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <header>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <h1 class="h2"><RouterLink to="/" class="text-light text-decoration-none">🎬PeliHouse</RouterLink></h1>
        <div>
          
        </div>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse d-flex justify-content-lg-end" id="navbarSupportedContent">
          <ul class="navbar-nav mb-2 mb-lg-0 mx-3">
            <li class="nav-item">
              <RouterLink class="nav-link" aria-current="page" to="/">Home</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/favoritos">Favoritos</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
  <slot></slot>
  <footer class="d-flex align-items-center bg-dark text-light">
    <p class="text-center w-100">&#169 PeliHouse-2025. Todos los derechos reservados</p>
  </footer>
</template>

<style scoped>

footer{
  height: 10vh;

}

</style>
