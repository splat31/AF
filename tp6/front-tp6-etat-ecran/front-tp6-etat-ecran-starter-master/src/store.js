import {createStore} from 'vuex'

export const store = createStore({
    state: {
        tasks: [],
        nextid: 0
    },
    mutations: {
        newtask(state,tache) {
            tache.id=state.nextid
            state.tasks.push(tache)
            state.nextid++
        },
        newcomment(state,comment) {
            state.tasks.find(task => task.id===comment.id).comments.push(comment.comment)
        }
    },
    getters: {
        getTaskById: (state) => (id) => {
            return state.tasks.find(task => task.id === id)
        }
    },
})
