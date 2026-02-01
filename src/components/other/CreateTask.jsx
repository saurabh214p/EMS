
import React, {useContext, useState}from 'react';
import { AuthContext } from '../../context/AuthProvider';


const CreateTask = () => {

    const [userData,setUserData] = useContext(AuthContext)

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [assignTo, setAssignTo] = useState('');
    const [category, setCategory] = useState('');

    const [task,setTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()
        
        setTask({date,title,description,category,active:false,newTask:true,failed:false,completed:false})
        const data = userData;

        data.forEach(function(e){
            if(assignTo == e.firstname){
                e.tasks.push(task);
                e.taskCount.newTask=e.taskCount.newTask+1;
            }
        })
        setUserData(data)
        console.log(data);

        setAssignTo('')
        setCategory('')
        setDate('')
        setDescription('')
        setTitle('')
    }

    return (
            <div>
                <form onSubmit={(e)=>{
                    submitHandler(e)
                }} className='flex  item-start justify-between'>
                    <div className='w-1/2'>
                        <div><h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input value={title} onChange={(e)=> setTitle(e.target.value)}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400'
                        type="text" placeholder='Make aUI design' />
                        </div>

                        <div><h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                        <input value={date} onChange={(e)=> setDate(e.target.value)} 
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' 
                        type="date" />
                        </div>

                        <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>AssignTo</h3>
                        <input value={assignTo} onChange={(e)=> setAssignTo(e.target.value)} 
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400'
                        type="text" placeholder='Employee Name' />
                        </div>

                        <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                        <input value={category} onChange={(e)=> setCategory(e.target.value)} 
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400'
                        type="text" placeholder='design dev etc' />
                        </div>
                    </div>

                    <div className='w-3/5 flex flex-col items-ce'>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                        <textarea  value={description} onChange={(e)=> setDescription(e.target.value)}
                         className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400 ' name="" id="" cols="30" rows="10"></textarea>
                        <button className='bg-emerald-500 py-3 hover:big-emerald-600 px-5 rounded text-sm mt-4 '>Create task!</button>
                    </div>

                
                
                </form>
            </div>
       
    );
}

export default CreateTask;
