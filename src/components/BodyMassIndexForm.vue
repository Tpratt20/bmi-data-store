
<script setup>
// imports the store data
import { useBMIStore } from "../stores/BMIStore.js";

import { storeToRefs } from "pinia";

// creates a variable to hold store data
const BMIStore = useBMIStore()

// passes store data to storeToRefs and returns an object containing the store data as reactive data. Assigns height and weight to variables of the same name
const { height, weight } = storeToRefs(BMIStore)


</script>

<template>

<!-- HTML elements that use v-model to keep store updated with user input -->
  <h2>Enter your height and weight</h2>

  <label>Height in meters:</label>
  <input v-model="height">

  <br>

  <label>Weight in kilograms:</label>
  <input v-model="weight" >


  

</template>

<style scoped>

</style>
