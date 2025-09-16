import { buildCreateSlice, createSlice } from '@reduxjs/toolkit'
import { createAsyncThunk } from '@reduxjs/toolkit'
import axiosClient from './utils/axiosClient'

export const registerUser = createAsyncThunk(
    'auth/register',
    async (userData,{rejectWithValue})=>{
    try{
        const response = await axiosClient.post('/user/register',userData);
        return response.data.user;
    }catch(error){
        return rejectWithValue(error)
    }
    },
);

export const loginUser = createAsyncThunk(
    'auth/login',
    async (credential,{rejectWithValue})=>{
    try{
        const response = await axiosClient.post('/user/login',credential);
        return response.data.user;
    }catch(error){
        return rejectWithValue(error)
    }
    },
);

export const checkAuth = createAsyncThunk(
    'auth/check',
    async (credential,{rejectWithValue})=>{
    try{
        const response = await axiosClient.get('/user/check');
        return response.data.user;
    }catch(error){
        return rejectWithValue(error)
    }
    },
);

export const logoutUser = createAsyncThunk(
    'auth/logout',
    async (_,{rejectWithValue})=>{
    try{
        const response = await axiosClient.post('/user/logout');
        return null;
    }catch(error){
        return rejectWithValue(error)
    }
    },
);

export const authSlicer = createSlice({
    name:'auth',
    initialState :{
        user:null,
        loading: false,
        isAuthenticated:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
         //registerUser
        .addCase(registerUser.pending,(state,action)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(registerUser.fulfilled,(state,action)=>{
        
            state.loading = false;
            state.isAuthenticated = !!action.payload;
            state.user = action.payload
        })
        .addCase(registerUser.rejected,(state,action)=>{
            state.loading = false;
            state.isAuthenticated = false;
            state.error = action.payload?.message || 'something went wrong';
            state.user = null
        })
        //loginUser
        .addCase(loginUser.pending,(state,action)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(loginUser.fulfilled,(state,action)=>{
        
            state.loading = false;
            state.isAuthenticated = !!action.payload;
            state.user = action.payload
        })
        .addCase(loginUser.rejected,(state,action)=>{
            state.loading = false;
            state.isAuthenticated = false;
            state.error = action.payload?.message || 'something went wrong';
            state.user = null
        })

        //checkAuth
        
        .addCase(checkAuth.pending,(state,action)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(checkAuth.fulfilled,(state,action)=>{
        
            state.loading = false;
            state.isAuthenticated = !!action.payload;
            state.user = action.payload
        })
        .addCase(checkAuth.rejected,(state,action)=>{
            state.loading = false;
            state.isAuthenticated = false;
            state.error = action.payload?.message || 'something went wrong';
            state.user = null
        })

        //logout User
        .addCase(logoutUser.pending,(state,action)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(logoutUser.fulfilled,(state,action)=>{
        
            state.loading = false;
            state.isAuthenticated = false;
            state.user = null;
            state.error = null;;
        })
        .addCase(logoutUser.rejected,(state,action)=>{
            state.loading = false;
            state.isAuthenticated = false;
            state.error = action.payload?.message || 'something went wrong';
            state.user = null
        })
        

    }
})

export default authSlicer.reducer;