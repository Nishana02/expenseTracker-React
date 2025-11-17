import axiosConfig from "./axiosConfig";

export const expenseDetails= async (reqBody)=>{
    return await axiosConfig("post","http://localhost:3000/expense",reqBody)
}

export const loadExpenseDetails=async()=>{
    return await axiosConfig("get","http://localhost:3000/expense","")
}

export const deleteExpense=async(id)=>{
    return await axiosConfig("delete",`http://localhost:3000/expense/${id}`,{})
}

export const editExpense=async(id,reqBody)=>{
    return await axiosConfig("put",`http://localhost:3000/expense/${id}`,reqBody)
}