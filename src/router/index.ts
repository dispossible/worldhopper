import { createRouter, createWebHistory } from "vue-router";
import SystemView from "@/views/SystemView.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            name: "System",
            component: SystemView,
        },
        // {
        //   path: "/",
        //   name: "home",
        //   component: HomeView,
        // },
        // {
        //   path: "/about",
        //   name: "about",
        //   component: () => import("../views/AboutView.vue"),
        // },
    ],
});

export default router;
