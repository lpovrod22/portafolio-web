import { createRouter, createWebHashHistory } from "vue-router";
import Home from "@/pages/home/Home.vue";
import Trabajos from "@/pages/trabajos/Trabajos.vue";
import TrabajosInicio from "@/pages/trabajos/TrabajosInicio.vue";
import Categoria from "@/pages/trabajos/Categoria.vue";
import Proyecto from "@/pages/trabajos/Proyecto.vue";
import SobreMi from "@/pages/sobre-mi/SobreMi.vue";
import Contacto from "@/pages/contacto/Contacto.vue";

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    { path: "/", name: "home", component: Home },
    {
      path: "/trabajos",
      component: Trabajos,
      children: [
        { path: "", name: "trabajos", component: TrabajosInicio },
        {
          path: ":categoria",
          name: "categoria",
          component: Categoria,
          children: [
            { path: ":proyecto", name: "proyecto", component: Proyecto },
          ],
        },
      ],
    },
    { path: "/sobre-mi", name: "sobre-mi", component: SobreMi },
    { path: "/contacto", name: "contacto", component: Contacto },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
});
