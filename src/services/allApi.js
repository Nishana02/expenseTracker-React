import axiosConfig from "./axiosConfig";
import { BaseUrl } from "./baseURL";


export const expenseDetails= async (reqBody)=>{
    return await axiosConfig("post",`${BaseUrl}/expense`,reqBody)
}

export const loadExpenseDetails=async()=>{
    return await axiosConfig("get",`${BaseUrl}/expense`,"")
}

export const deleteExpense=async(id)=>{
    return await axiosConfig("delete",`${BaseUrl}/expense/${id}`,{})
}

export const editExpense=async(id,reqBody)=>{
    return await axiosConfig("put",`${BaseUrl}/expense/${id}`,reqBody)
}