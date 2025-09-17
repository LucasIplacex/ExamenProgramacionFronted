<template>
  <br><br>
  <form @submit.prevent="submitForm" class="container">
    <!-- Nombre -->
    <div class="form-group">
      <label for="name">Nombre:</label>
      <input type="text" id="name" v-model="form.name" @input="validateName" class="form-control"/>
      <p v-if="errors.name" class="error-message">{{ errors.name }}</p>
    </div>

    <!-- Correo -->
    <div class="form-group">
      <label for="email">Correo:</label>
      <input type="email" id="email" v-model="form.email" @input="validateEmail" class="form-control"/>
      <p v-if="errors.email" class="error-message">{{ errors.email }}</p>
    </div>

    <!-- Contraseña -->
    <div class="form-group">
      <label for="password">Contraseña:</label>
      <input type="password" id="password" v-model="form.password" @input="validatePassword" class="form-control"/>
      <p v-if="errors.password" class="error-message">{{ errors.password }}</p>
    </div>

    <!-- Repetir Contraseña -->
    <div class="form-group">
      <label for="confirmPassword">Repetir Contraseña:</label>
      <input type="password" id="confirmPassword" v-model="form.confirmPassword" @input="validateConfirmPassword" class="form-control"/>
      <p v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</p>
    </div>

    <button type="submit" class="btn btn-primary">Enviar</button>
  </form>
</template>

<script>
export default {
  data() {
    return {
      form: {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      errors: {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      }
    };
  },
  methods: {
    validateName() {
      if (!this.form.name) {
        this.errors.name = 'El campo nombre es requerido';
      } else if (/\d/.test(this.form.name)) {
        this.errors.name = 'El nombre no debe contener números';
      } else {
        this.errors.name = '';
      }
    },
    validateEmail() {
      const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      if (!this.form.email) {
        this.errors.email = 'El campo correo es requerido';
      } else if (!emailRegex.test(this.form.email)) {
        this.errors.email = 'El correo es inválido';
      } else {
        this.errors.email = '';
      }
    },
    validatePassword() {
      if (!this.form.password) {
        this.errors.password = 'El campo contraseña es requerido';
      } else {
        this.errors.password = '';
      }
      if (this.form.confirmPassword) {
        this.validateConfirmPassword();
      }
    },
    validateConfirmPassword() {
      if (!this.form.confirmPassword) {
        this.errors.confirmPassword = 'El campo repetir contraseña es requerido';
      } else if (this.form.confirmPassword !== this.form.password) {
        this.errors.confirmPassword = 'Las contraseñas no coinciden';
      } else {
        this.errors.confirmPassword = '';
      }
    },
    submitForm() {
      this.validateName();
      this.validateEmail();
      this.validatePassword();
      this.validateConfirmPassword();

      if (!Object.values(this.errors).some(error => error !== '')) {
        alert('El registro se ha realizado correctamente');
        this.form.name = '';
        this.form.email = '';
        this.form.password = '';
        this.form.confirmPassword = '';
      }
    }
  }
};
</script>
<style scoped>
.container {
  width: 50%;
  margin: 0 auto;
  padding: 20px;
  text-align: center; 
  border: none; 
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 10px;
}

input[type="text"],
input[type="password"],
input[type="email"] {
  width: 100%;
  padding: 10px;
  margin-bottom: 5px;
  border: 1px solid #ccc; 
  border-radius: 0; 
  text-align: left; 
  outline: none;
  background-color: #fff; 
}

.error-message {
  color: red;
  margin-top: 5px;
  text-align: center; 
}

button {
  padding: 10px 20px;
  background-color: #6fa36f;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  display: inline-block; 
  text-align: center;
  margin-top: 10px;
  float: left; 
}

button:hover {
  background-color: #0056b3;
}
</style>
