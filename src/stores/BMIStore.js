import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// Calls defineStore, passing a store id and a function as an argument. The function contains all of the state in the store
export const useBMIStore = defineStore('bmi-store', () => {

    // stores height and weight as reactive data
    const height = ref(0)
    const weight = ref(0)

    // calls the computed function to calculate bmi from heigh and weight and reactively update it
    const usersBmi = computed( () => {
    // TODO fix math
    return weight.value / ( height.value * height.value )
})

    return {
        height,
        weight,
        usersBmi

    }


})