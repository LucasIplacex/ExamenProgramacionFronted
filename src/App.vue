<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-secondary">
      <div class="container-fluid">
        <span class="navbar-brand">Programacion Front End</span>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Calculo de calificaciones</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/Ejercicio2">Formulario de Registro</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/EnConstruccion">En Construcción</router-link>
            </li>
          </ul>

          <form class="d-flex ms-auto">
            <input
              class="form-control me-2"
              type="search"
              placeholder="Buscar"
              aria-label="Search"
            />
            <button class="btn btn-outline-light" type="submit">Buscar</button>
          </form>
        </div>
      </div>
    </nav>

    <router-view />
  </div>
</template>
