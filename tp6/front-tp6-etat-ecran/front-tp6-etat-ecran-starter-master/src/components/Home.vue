<template>
    <div class="base">
        <div class="home">
            <input type="text" v-model="title" placeholder="Titre" />
            <input type="text" v-model="description" placeholder="Description"/>
            <button type="button"  class="btn btn-primary" @click="button">
               Ajouter
            </button>

        </div>

        <hr/>


        <div class="home2">
            <p>Titre</p>
            <p>Commentaires</p>

        </div>
    </div>

    <div>
        <Tache v-for="tache in this.$store.state.tasks" :key ="tache.id" :task="tache"/>
    </div>
</template>

<script>
    import Tache from "./Tache"
    export default {
        name: "Home",
        components: {
            Tache
        },
        emits: [],
        data() {
            return {
                id: 0,
                title: '',
                description: '',

            }
        },
        methods: {
            button() {
                this.$store.commit('newtask', {title: this.title, description: this.description,comments: []})
                this.title =''
                this.description=''
            }
        }
    }
</script>

<style scoped>
    .base {
        width: 300px;
        margin-left: 30px;
    }

    .base hr {
        border: none;
        border-top: 1px solid #dddddd;
        margin-bottom: 20px;
        margin-top: 30px;
    }


    .home {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
        max-width: 300px;
        margin: 0;

    }
    .home input {
        width: 100%;
    }
    .home button {
        width: 100%;
    }
    .home2 {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        max-width: 270px;
        margin: 0;
        margin-left: 15px;
        margin-bottom: -20px;
    }



</style>