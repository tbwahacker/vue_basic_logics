<template>
<div class="mt-2 ml-4 mr-4 ">
    <h1>Register</h1>
    <form @submit.prevent="register">
        <div class="form-group">
            <input v-model="name" class="form-control" type="name" placeholder="Name"/>
        </div>
        <div class="form-group">
            <input v-model="email" class="form-control" type="email" placeholder="Email"/>
        </div>
        <div class="form-group">
            <input v-model="password" class="form-control" type="password" placeholder="Password"/>
        </div>
        <button type="submit" class="btn btn-success">Register</button>
    </form>
    <div class="alert alert-danger mt-2" v-if="error">{{ error }}</div>
</div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'RegiterView',
    data(){
        return{
            name: '',
            email: '',
            password: '',
            error: null
        }
    },
    methods: {
        // 127.0.0.1:00245/api/v1/register
        async register(){
            try {
                const response = await axios.post('http://127.0.0.1:00245/api/v1/register',{
                name: this.name,
                email: this.email,
                password: this.password
            })
            if (response.status == 200){
                if (response.data.token){
                    localStorage.setItem('token', response.data.token)
                    this.$emit('user', response.data.user)
                    this.$router.push('/booking')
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