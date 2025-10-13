<template>
    <p>  Welcome <strong>{{ user.username }}</strong></p>  
    <h1>Booking</h1> <button class="btn btn-danger" @click="logout">Logout</button>
    <div class="mt-5" v-if="role=='admin'">
        <form @submit.prevent="addBookings">
        <div class="form-group">
            <input v-model="name" class="form-control" type="text" placeholder="Name" value="{{ booking_id ? name : '' }}"/>
        </div>
        <div class="form-group">
            <input v-model="quantity" class="form-control" type="number" placeholder="Quantity" value="{{ booking_id ? quantity : '' }}"/>
        </div>
        <div class="form-group">
            <input v-model="selling_price" class="form-control" type="number" placeholder="Price"  value="{{ booking_id ? selling_price : '' }}"/>
        </div>
        <button type="submit" class="btn btn-success">{{ booking_id ? 'Update' : 'Submit' }}</button>
    </form>
    </div>
    <div class="mt-5" v-if="role=='employee' || role=='client'">
        <table>
            <thead>
                <tr>
                    <th>id</th>
                    <th>name</th>
                    <th>Qty</th>
                    <th>Selling Price</th>
                    <td>actions</td>
                </tr>
            </thead>
            <tbody>
                <tr v-for="booking in bookings" :key="booking.id">
                    <td>{{ booking.id }}</td>
                    <td>{{ booking.name }}</td>
                    <td>{{ booking.quantity }}</td>
                    <td>{{ booking.selling_price }}</td>
                    <td><button class="btn btn-danger" @click="deleteItems(booking.id)">Del</button></td>
                    <td><button class="btn btn-success" @click="updateItems(booking)">Edit</button></td>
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
    props: ['user', 'role'],
    async created(){
        await this.fetchBookings()
    },
    data(){
        return{
            bookings: [],
            error: null,
            selling_price: 0,
            quantity: 0,
            name: '',
            booking_id: null
        }
    },
    methods: {
        async addBookings(){
            var res = null
            if(this.booking_id){
                res = await axios.put('http://127.0.0.1:8000/api/v1/products/'+this.booking_id,{
                name: this.name,
                quantity: this.quantity,
                selling_price: this.selling_price
            },{
                headers: {
                    Authorization: 'Bearer '+localStorage.getItem('access_token')
                }
            })
            }else{
                res = await axios.post('http://127.0.0.1:8000/api/v1/products',{
                name: this.name,
                quantity: this.quantity,
                selling_price: this.selling_price
            },{
                headers: {
                    Authorization: 'Bearer '+localStorage.getItem('access_token')
                }
            })
            }
            
            if (res.status == 201){
                await this.fetchBookings()
                this.error = res.data.success
            }
            await this.resetInfo()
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
        },
        async updateItems(booking){
            this.booking_id = booking.id
            this.name = booking.name
            this.quantity = booking.quantity
            this.selling_price = booking.selling_price
        },
        async resetInfo(){
            this.booking_id = null
        },
        async logout(){
            const response = await axios.post('http://127.0.0.1:8000/api/v1/logout',{
                refresh: localStorage.getItem('refresh_token')
            }, {
            headers : {
                Authorization: 'Bearer '+localStorage.getItem('access_token')
            }
            })
            if(response.status == 200 && response.data.success){
                localStorage.removeItem('access_token')
                localStorage.removeItem('refresh_token')
                this.$router.push('/login')
            }
        }
    }
}
</script>