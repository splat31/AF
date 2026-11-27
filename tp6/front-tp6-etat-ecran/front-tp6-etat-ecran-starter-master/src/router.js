import { createWebHistory, createRouter } from "vue-router";
import Home from "@/components/Home.vue";
import TodoDetail from "@/components/TodoDetail.vue"
const routes = [
    {
        path: "/",
        name: "Home",
        component: Home,
    },
    {
        path: "/todo/:id",
        name: "TodoDetail",
        component: TodoDetail,
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
