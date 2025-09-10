import { createSlice,createAsyncThunk } from "@reduxjs/toolkit"

const API="http://localhost:5000/api/employees"

export const fetchEmp=createAsyncThunk("emp/fetchEmp",async()=>{
  const res=await fetch(API)
  if(!res.ok) throw new Error("Failed to fetch employees")
  return res.json()
})

export const addEmp=createAsyncThunk("emp/addEmp",async(eData)=>{
  const res=await fetch(API,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      name:eData.name,
      employee_id:eData.employeeId,
      department:eData.department,
      designation:eData.designation,
      project:eData.project,
      type:eData.type,
      status:eData.status,
      avatar:eData.avatar
    })
  })
  if(!res.ok) throw new Error("Failed to add employee")
  return res.json()
})

export const updEmp=createAsyncThunk("emp/updEmp",async({id,data})=>{
  const res=await fetch(`${API}/${id}`,{
    method:"PUT",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      name:data.name,
      employee_id:data.employeeId,
      department:data.department,
      designation:data.designation,
      project:data.project,
      type:data.type,
      status:data.status,
      avatar:data.avatar
    })
  })
  if(!res.ok) throw new Error("Failed to update employee")
  return res.json()
})

export const delEmp=createAsyncThunk("emp/delEmp",async(id)=>{
  const res=await fetch(`${API}/${id}`,{method:"DELETE"})
  if(!res.ok) throw new Error("Failed to delete employee")
  return id
})

const empSlice=createSlice({
  name:"emp",
  initialState:{list:[],status:"idle",error:null,msg:null},
  reducers:{
    clearMsg:(state)=>{state.msg=null}
  },
  extraReducers:(builder)=>{
    builder
      .addCase(fetchEmp.pending,(state)=>{state.status="loading"})
      .addCase(fetchEmp.fulfilled,(state,action)=>{
        state.status="succeeded"
        state.list=action.payload.map((e)=>({
          id:e.id.toString(),
          name:e.name,
          employeeId:e.employee_id,
          department:e.department,
          designation:e.designation,
          project:e.project,
          type:e.type,
          status:e.status,
          avatar:e.avatar
        }))
      })
      .addCase(fetchEmp.rejected,(state,action)=>{
        state.status="failed"
        state.error=action.error.message
      })
      .addCase(addEmp.fulfilled,(state,action)=>{
        state.list.unshift({
          id:action.payload.id.toString(),
          name:action.payload.name,
          employeeId:action.payload.employee_id,
          department:action.payload.department,
          designation:action.payload.designation,
          project:action.payload.project,
          type:action.payload.type,
          status:action.payload.status,
          avatar:action.payload.avatar
        })
        state.msg="Employee added successfully"
      })
      .addCase(updEmp.fulfilled,(state,action)=>{
        const idx=state.list.findIndex((e)=>e.id===action.payload.id.toString())
        if(idx!==-1){
          state.list[idx]={
            id:action.payload.id.toString(),
            name:action.payload.name,
            employeeId:action.payload.employee_id,
            department:action.payload.department,
            designation:action.payload.designation,
            project:action.payload.project,
            type:action.payload.type,
            status:action.payload.status,
            avatar:action.payload.avatar||"/eye-phone.jpg"
          }
        }
        state.msg="Employee updated successfully"
      })
      .addCase(delEmp.fulfilled,(state,action)=>{
        state.list=state.list.filter((e)=>e.id!==action.payload.toString())
        state.msg="Employee deleted successfully"
      })
  }
})

export const {clearMsg}=empSlice.actions
export default empSlice.reducer
