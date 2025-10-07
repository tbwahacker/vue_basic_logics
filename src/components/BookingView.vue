<template>
    <h1>Booking</h1>
    <div class="mt-5">
        <form @submit.prevent="addBookings">
        <div class="form-group">
            <input v-model="name" class="form-control" type="text" placeholder="Name"/>
        </div>
        <div class="form-group">
            <input v-model="quantity" class="form-control" type="number" placeholder="Quantity"/>
        </div>
        <div class="form-group">
            <input v-model="selling_price" class="form-control" type="number" placeholder="Price"/>
        </div>
        <button type="submit" class="btn btn-success">Submit</button>
    </form>
    </div>
    <div class="mt-5">
        <table>
            <thead>
                <tr>
                    <th>id</th>
                    <th>name</th>
                    <td>actions</td>
                </tr>
            </thead>
            <tbody>
                <tr v-for="booking in bookings" :key="booking.id">
                    <td>{{ booking.id }}</td>
                    <td>{{ booking.name }}</td>
                    <td><button class="btn btn-danger" @click="deleteItems(booking.id)">Del</button></td>
                    <td><button class="btn btn-success">Edit</button></td>
                </tr>
            </tbody>
        </table>
        <div class="alert alert-danger mt-2" v-if="error">{{ error }}</div>
    </div>
</template>
<script>
import axios from 'axios';

export default{
    name: 'BookingView',
    async created(){
        await this.fetchBookings()
    },
    data(){
        return{
            bookings: [],
            error: null,
            selling_price: 0,
            quantity: 0,
            name: ''
        }
    },
    methods: {
        async addBookings(){
            const res = await axios.post('http://127.0.0.1:8000/api/v1/products',{
                name: this.name,
                quantity: this.quantity,
                selling_price: this.selling_price
            },{
                headers: {
                    Authorization: 'Bearer '+localStorage.getItem('access_token')
                }
            })
            if (res.status == 201){
                await this.fetchBookings()
            }
        },
        async deleteItems(id){
            const res = await axios.delete('http://127.0.0.1:8000/api/v1/products/'+id, {
                headers: {
                    Authorization: 'Bearer '+localStorage.getItem('access_token')
                }
            })
            if (res.status == 200){
                await this.fetchBookings()
            }
        },
        async fetchBookings(){
            try {
            const response = await axios.get('http://127.0.0.1:8000/api/v1/products', {
            headers : {
                Authorization: 'Bearer '+localStorage.getItem('access_token')
            }
            })
            console.log(response)
            const bookings = response.data.products
            this.bookings = bookings
            this.error = response.data.message
        } catch (error) {
            this.error = error
        }
        }
    }
}
</script>