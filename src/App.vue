<script setup lang="ts">

</script>

<template>
  <div class="app">
    <header>
      <h1>Sistema de gestión</h1>

      <nav>

        <RouterLink to="/personas">Personas</RouterLink>
        <RouterLink to="/notas">Notas</RouterLink>

      </nav>

    </header>

    <main>
      <RouterView></RouterView>
    </main>

  </div>
</template>

<style scoped>

  .app{
    min-height: 100vh;
    background-color: #f5f6fa;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 40px;
    background-color: #1e293b;

    .h1 {
      color: white;
    }
  }

  nav{
    display: flex;
    gap: 20px
  }

  nav a {
    color: white;
    text-decoration: none;
  }

  nav a.router-link-active {
    color: #38bdf8;
    font-weight: bold;
  }

  main {
    padding: 25px;
  }

</style>