<template>
    <div class="base">
        <hr/>
        <div class="ligne">
            <router-link :to="'/todo/' + task.id">
                {{ task.title }}
            </router-link>
            <p> {{Nbcommentaire}}</p>
        </div>
    </div>
</template>

<script>
    export default {
        name: "Home",
        props: {
            task: {
                type: Object,
                required: true
            }
        },
        emits: [],
        data() {
            return {

            }
        },
        methods: {

        },
        computed: {
            Nbcommentaire: function() {
                return this.task.comments.length
            }
        }

}
</script>

<style scoped>
    .base {
        margin-top: 1px;
    }
    .base hr {
        display: flex;
        border: none;
        border-top: 1px solid #dddddd;
        align-items: center;
        width: 270px;
    }
    .ligne {
        margin-top: -10px;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        width: 270px;
        margin-right: 15px;
        margin-left: 15px;
    }
</style>