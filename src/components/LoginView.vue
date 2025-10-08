<template>
<div class="mt-2 ml-4 mr-4 ">
    <h1>Login</h1>
    <form @submit.prevent="login">
        <div class="form-group">
            <input v-model="username" class="form-control" type="text" placeholder="Username"/>
        </div>
        <div class="form-group">
            <input v-model="password" class="form-control" type="password" placeholder="Password"/>
        </div>
        <button type="submit" class="btn btn-success">Login</button>
        
    </form>
    <div class="alert alert-danger mt-2" v-if="error">{{ error }}</div>
</div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'LoginView',
    data(){
        return{
            username: '',
            password: '',
            error: null
        }
    },
    methods: {
        // 127.0.0.1:00245/api/v1/login
        async login(){
            try {
                const response = await axios.post('http://127.0.0.1:8000/api/v1/login',{
                username: this.username,
                password: this.password
            })
            const {user, tokens} = response.data
            console.log(response.data)
            if (response.status == 200){
                if (user){
                    localStorage.setItem('access_token', tokens.access)
                    this.$emit('logged', user)
                    this.$router.push('/booking')
                }else{
                this.error = 'Invalid user credentials!'
                 }
            }else{
                this.error = 'Something went wrong!'
            }
            } catch (err) {
                this.error = err
            }
        }
    }
}
</script>