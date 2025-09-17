<template>
  <div id="app" class="container mt-5">

    <!-- Formulario -->
    <form @submit.prevent="calcularPromedio">

      <!-- Nota 1 -->
      <div class="form-group">
        <label for="nota1">Nota 1</label>
        <input
          type="number"
          id="nota1"
          v-model.number="nota1"
          @input="validarCampos"
          class="form-control"
          min="10"
          max="70"
        />
      </div>

      <!-- Nota 2 -->
      <div class="form-group">
        <label for="nota2">Nota 2</label>
        <input
          type="number"
          id="nota2"
          v-model.number="nota2"
          @input="validarCampos"
          class="form-control"
          min="10"
          max="70"
        />
      </div>

      <!-- Nota 3 -->
      <div class="form-group">
        <label for="nota3">Nota 3</label>
        <input
          type="number"
          id="nota3"
          v-model.number="nota3"
          @input="validarCampos"
          class="form-control"
          min="10"
          max="70"
        />
      </div>

      <!-- Asistencia -->
      <div class="form-group">
        <label for="asistencia">Asistencia %</label>
        <input
          type="number"
          id="asistencia"
          v-model.number="asistencia"
          @input="validarCampos"
          class="form-control"
          min="0"
          max="100"
        />
      </div>

      <!-- Botón -->
      <button type="submit" class="btn btn-primary mt-3">Calcular</button>

    <br>
    <br>
      
      <p v-if="errorGeneral" class="error-general mt-2">
        Por favor, ingrese valores válidos para las notas y la asistencia
      </p>

    </form>
    
    <br>
    
    <div v-if="resultado !== null">
      <p>El Promedio es: {{ promedio.toFixed(2) }}</p>
      <p v-if="resultado">Tu estado es: Aprobado</p>
      <p v-else>Tu estado es: Reprobado</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nota1: null,
      nota2: null,
      nota3: null,
      asistencia: null,
      promedio: 0,
      resultado: null,
      errorGeneral: false
    };
  },
  methods: {
    validarCampos() {
      this.errorGeneral = (
        this.nota1 === null || this.nota1 < 10 || this.nota1 > 70 ||
        this.nota2 === null || this.nota2 < 10 || this.nota2 > 70 ||
        this.nota3 === null || this.nota3 < 10 || this.nota3 > 70 ||
        this.asistencia === null || this.asistencia < 0 || this.asistencia > 100
      );
    },
    calcularPromedio() {
      this.validarCampos(); 
      if (this.errorGeneral) {
        this.promedio = 0;
        this.resultado = null;
        return;
      }

      this.promedio = (this.nota1 * 0.35) + (this.nota2 * 0.35) + (this.nota3 * 0.30);
      this.resultado = this.promedio >= 40 && this.asistencia >= 80;
    }
  }
};
</script>

<style scoped>
#app {
  width: 100%;
  max-width: 600px; 
  margin: 0 auto;
  text-align: center;
  padding: 15px;
}

.form-group {
  margin-bottom: 15px;
}

.btn-primary {
  background-color: #007bff;
  border: none;
}

.error-general {
  color: red;
}
</style>
