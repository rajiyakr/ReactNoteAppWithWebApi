import React,{useState,useEffect} from 'react'

const ToDoForm = ({onSubmit, initialData}) => {
    const[title,setTitle]=useState(initialData?.title || '');
    const[isCompleted,setIsCompleted]= useState(initialData?.isCompleted || false);

     useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setIsCompleted(initialData.isCompleted);
    } else {
      // Reset state for new todo creation
      setTitle('');
      setIsCompleted(false);
    }
  }, [initialData]);

    const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, isCompleted });
    // This is the correct way to handle form resets in a controlled component
    setTitle(''); // <-- Reset the title state
    setIsCompleted(false); // <-- Reset the isCompleted state
  };
    
  return (
    <form onSubmit={handleSubmit}>
        <input className='title' value={title} onChange={(e)=>setTitle(e.target.value)}
        placeholder="Title"required />
        <label>
            <input className='checkBox' type="checkbox"checked={isCompleted} onChange={()=>setIsCompleted(!isCompleted)}/>
            Completed</label>
        <button type="submit">{initialData ? 'Update' : 'Add'}</button>

    </form>
  )
}

export default ToDoForm
