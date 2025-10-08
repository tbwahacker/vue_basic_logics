<template>
<div class="app ml-4 mr-4">
  <!-- <router-view /> -->
  <router-view :user="user" @logged="user = $event"/>
</div>
</template>

<script>
export default {
  name: 'App',
  data(){
    return{
      user: null
    }
  },
  components: {
    // LoginView
  },
}
</script>
