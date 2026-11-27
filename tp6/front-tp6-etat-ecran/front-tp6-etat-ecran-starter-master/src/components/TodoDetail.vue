<template>
    <div class="base">
        <router-link to="/">
            Retour au menu principal
        </router-link>
        <h1>{{this.$route.params.id}}: {{title}}</h1>
        <p>{{description}}</p>
        <hr>
        <h3>Commentaires</h3>
        <ul class="comm">
            <li v-for="(comment, index) in this.$store.getters.getTaskById(Number(this.$route.params.id)).comments" :key="index">
                {{comment}}
            </li>
        </ul>

        <input type="text" v-model="commentaire"/>
        <button type="button"  class="btn btn-primary" @click="button">
            Ajouter commentaire
        </button>
    </div>

</template>

<script>
    export default {
        name: "TodoDetail",
        props: {
        },
        emits: [],
        data() {
            return {
                commentaire: '',
            }
        },
        methods: {
            button() {
                this.$store.commit("newcomment", {id:Number(this.$route.params.id),comment:this.commentaire})
                this.commentaire= ''
            }
        },
        computed: {
            title() {
                return this.$store.getters.getTaskById(Number(this.$route.params.id)).title
            },
            description() {
                return this.$store.getters.getTaskById(Number(this.$route.params.id)).description
            }
        }

    }
</script>

<style scoped>
    .base {
        display: flex;
        gap: 10px;
        flex-direction: column;
        text-align: left;
        width: 200px;
    }
    .base hr {
        display: flex;
        border: none;
        border-top: 1px solid #dddddd;
        align-items: center;
        width: 270px;
    }
    .comm {
        padding-left: 20px;
        width: 200px;
    }
    .comm li{
        margin-top: -6px;
        margin-bottom: -6px;
        border-top: 0px;
        overflow-wrap: anywhere;
        width: 200px;
    }
</style>