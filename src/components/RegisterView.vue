<template>
<div class="mt-2 ml-4 mr-4 ">
    <h1>Register</h1>
    <form @submit.prevent="register">
        <div class="form-group">
            <input v-model="username" class="form-control" type="name" placeholder="Username"/>
        </div>
        <div class="form-group">
            <input v-model="password" class="form-control" type="password" placeholder="Password"/>
        </div>
        <div class="form-group">
            <select v-model="role" class="form-control">
                <option disabled value="">Selct Role</option>
                <option value="admin">Admin</option>
                <option value="client">Client</option>
                <option value="employee">Employee</option>
            </select>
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
            username: '',
            role: '',
            password: '',
            error: null
        }
    },
    methods: {
        // 127.0.0.1:00245/api/v1/register
        async register(){
            try {
                const response = await axios.post('http://127.0.0.1:8000/api/v1/register',{
                username: this.username,
                role: this.role,
                password: this.password
            })
            const {user, tokens, role} = response.data
            console.log(response.data)
            if (response.status == 201){
                if (user){
                    localStorage.setItem('access_token', tokens.access)
                    localStorage.setItem('refresh_token', tokens.refresh)
                    localStorage.setItem('role', role)
                    this.$emit('logged', user)
                    this.$emit('role', role)
                    this.$router.push('/booking')
                }else{
                this.error = 'Invalid user credentials!'
                 }
            }else{
                this.error = response.data.error || 'Something went wrong!'
            }
            } catch (err) {
                this.error = err
            }
        }
    }
}
</script>