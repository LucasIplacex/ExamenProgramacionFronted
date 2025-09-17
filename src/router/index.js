import { createWebHistory, createRouter } from "vue-router";
import Ejercicio1 from "@/views/Ejercicio1.vue";
import Ejercicio2 from "@/views/Ejercicio2.vue";
import EnConstruccion from "@/views/EnConstruccion.vue";

const routes = [
  {
    path: "/",
    name: "Ejercicio1",
    component: Ejercicio1,
  },
  {
    path: "/ejercicio2",
    name: "Ejercicio2",
    component: Ejercicio2,
  },
    {
    path: "/En Construccion",
    name: "En Construccion",
    component: EnConstruccion,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;