import React, { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { deleteExpense, editExpense, expenseDetails, loadExpenseDetails } from './services/allApi';



const Home = () => {

    const [inputName,setInputName]=useState("")
    const [inputAmount,setInputAmount]=useState("")
    const [inputCategory,setInputCategory]=useState("")
    const [inputDate,setInputDate]=useState("")
    const [editExpenseDetails,setEditExpense]=useState({})
    const [editId,setEditId]=useState(null)
    const [expenseData,setExpensetData]=useState([])
   

    useEffect(()=>{
        loadExpense()
    },[]
)

    const addClick=async()=>{
        let reqBody={
            name:inputName,
            amount:inputAmount,
            category:inputCategory,
            date:inputDate
        }
        let apiResponse=await expenseDetails(reqBody)
        console.log(apiResponse)
        if(apiResponse.status==201){
            alert("Successfully Added")
            loadExpense()
        }else{
            alert("Something went wrong.Error occured")
        }
    }

    const loadExpense=async()=>{
        let apiResponse=await loadExpenseDetails()
        console.log(apiResponse)
        if(apiResponse.status==200){
            setExpensetData(apiResponse.data)
        }else{
            alert("Something went wrong can't access data")
        }
    }

    const onDeleteClick=async(id)=>{
      let apiResponse=await deleteExpense(id)
      console.log(apiResponse)
      if(apiResponse.status==200){
        alert("Successfully deleted")
        loadExpense()
      }
    }

    const oneditBtnClick=(expense)=>{
      setInputName(expense.name)
      setInputAmount(expense.amount)
      setInputCategory(expense.category)
      setInputDate(expense.date)
       setEditId(expense.id)
    }
    const editClick=async()=>{
        let reqBody={
            name:inputName,
            amount:inputAmount,
            category:inputCategory,
            date:inputDate
        }
        let apiResponse=await editExpense(editId,reqBody)
        console.log(apiResponse)
        if(apiResponse.status==200){
            alert("Successfully edited")
            loadExpenseDetails()
            setInputName("")
            setInputAmount("")
            setInputCategory("")
            setInputDate("")
            setEditId(null)
        }else{
            alert("Error occuring during edit")
        }
    }

  return (
    <>
    <div style={{ backgroundColor: "#121212", minHeight: "100vh", color: "white" }}>
  <h1 className="text-center py-4" style={{ color: "#BB86FC" }}>
    Expense Tracker
  </h1>
  <div className="d-flex justify-content-center align-items-center">
    <div
      className="p-4 rounded-4"
      style={{
        backgroundColor: "#1E1E1E",
        width: "90%",
        maxWidth: "400px",
        boxShadow: "0px 0px 10px rgba(187,134,252,0.4)",
      }}
    >
      <div className="text-center mb-3">
        <input
          className="form-control text-center"
          onChange={(e)=>setInputName(e.target.value)}
          type="text"
          placeholder="Name"
          value={inputName}
        />
      </div>
      <div className="text-center mb-3">
        <input
          className="form-control text-center"
          onChange={(e)=>setInputAmount(e.target.value)}
          type="text"
          placeholder="Amount"
          value={inputAmount}
        />
      </div>
      <div className="text-center mb-3">
        <input
          className="form-control text-center"
          onChange={(e)=>setInputCategory(e.target.value)}
          type="text"
          placeholder="Category"
          value={inputCategory}
        />
      </div>
      <div className="text-center mb-3">
        <input
          className="form-control text-center"
          onChange={(e)=>setInputDate(e.target.value)}
          type="date"
          placeholder="Date"
          value={inputDate}
        />
      </div>
      <div className="text-center">
      {
        editId? <button
          onClick={editClick}
          className="btn text-white px-4"
          style={{
            backgroundColor: "#BB86FC",
            border: "none",
            borderRadius: "8px",
          }}
        >
          Edit Details
        </button>:<button
          onClick={addClick}
          className="btn text-white px-4"
          style={{
            backgroundColor: "#BB86FC",
            border: "none",
            borderRadius: "8px",
          }}
        >
          Add
        </button>
      }
        
      </div>
      </div>
      </div>

    <Container>
   <Table
  striped
  bordered
  hover
  variant="dark"
  className="mt-5"
  style={{
    backgroundColor: "#1E1E1E",
    color: "#E0E0E0",
    borderColor: "#333333",
  }}
>
  <thead style={{ backgroundColor: "#2C2C2C", color: "#BB86FC" }}>
    <tr>
      <th>#</th>
      <th>Name</th>
      <th>Amount</th>
      <th>Category</th>
       <th>Date</th>
       <th>Actions</th>
    </tr>
  </thead>
  <tbody>
  {
      expenseData.length > 0? <>
        {
          expenseData.map((eachExpense,index)=>(
            <tr key={index}>
      <td>{index+1}</td>
      <td>{eachExpense.name}</td>
      <td>{eachExpense.amount}</td>
      <td>{eachExpense.category}</td>
      <td>{eachExpense.date}</td>
      <td>
      <Button  onClick={()=>oneditBtnClick(eachExpense)} variant="warning">Edit</Button>
      <Button onClick={()=>onDeleteClick(eachExpense.id)} className="ms-3" variant="danger">Delete</Button>
      </td>
    </tr>
          ))
        }
      </>:<h1 className='text-center text-light'>No Data can be Added</h1>
  }
  </tbody>
</Table>
    </Container> 
    </div>
    </>
  )
}

export default Home