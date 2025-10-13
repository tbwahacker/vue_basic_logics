<template>
<div class="app ml-4 mr-4">
  <!-- <router-view /> -->
  <router-view :user="user" :role="role" @logged="user = $event" @role="role = $event"/>
</div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'App',
  async created(){
    await this.checkUser()
  },
  data(){
    return{
      user: localStorage.getItem('access_token'),
      role: localStorage.getItem('role')
    }
  },
  components: {
    // LoginView
  },
  methods: {
    async checkUser(){
            try {
              var access = localStorage.getItem('access_token')
            console.log('mose: '+access)
            const response = await axios.post('http://127.0.0.1:8000/api/v1/user',{
                access_token: access
            }, {
            headers : {
                Authorization: 'Bearer '+access
            }
            })
            const {success, user} = response.data
            if(response.status == 200 && success){ // if token is still
                this.user = user
                this.$router.push('/booking')
            }
            else{
              localStorage.removeItem('access_token')
              localStorage.removeItem('refresh_token')
              this.$router.push('/login')
            }
            } catch (error) {
              if (error.status == 500){
                localStorage.removeItem('access_token')
                localStorage.removeItem('refresh_token')
                this.$router.push('/login')
              }
            }
        }
  }
}
</script>
