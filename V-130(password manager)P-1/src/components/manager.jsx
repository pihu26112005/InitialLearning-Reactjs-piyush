import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { v4 as uuid } from 'uuid'

const manager = () => {
    const [form, setForm] = useState({ url: "", username: "", password: "" });
    const ref = useRef();
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [passwordarray, setPasswordArray] = useState([]);

    const getpasswords = async () => {
        let response = await fetch('http://localhost:3000/'); // bydefault get request
        let data = await response.json();
        setPasswordArray(data); // backebd se parse hoke hi aa rha hai
    }

    useEffect(() => {
        getpasswords();
        // let passwords = localStorage.getItem('passwords');
        // if (passwords) {
        //     setPasswordArray(JSON.parse(passwords));
        // }
    }, [])

    const changevisibility = () => {
        if (ref.current.src.includes('visibility')) {
            ref.current.src = '/visible.png';
        }
        else {
            ref.current.src = '/visibility.png';
        }
        setPasswordVisible(!passwordVisible);
    }

    const handlechange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const savepassword = async () => {
        if (form.url.length > 3 && form.username.length > 3 && form.password.length > 3) {
            // if such id exist in db (matlab edit vala case), delet 
            await fetch('http://localhost:3000/', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: form.id })
            });

            setPasswordArray([...passwordarray, { ...form, "id": uuid() }]);
            await fetch('http://localhost:3000/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, "id": uuid() })
            });
            setForm({ url: "", username: "", password: "" });
            // localStorage.setItem('passwords', JSON.stringify([...passwordarray, {...form,"id":uuid()}]));
        }
        else
            alert('Please fill all the fields and make sure they are atleast 4 characters long.');
    }

    const copyitem = (data) => {
        navigator.clipboard.writeText(data);
    }

    const deletitem = async (id) => {
        let newpasswordarray = passwordarray.filter((item) => item.id !== id);
        let c = confirm('Are you sure you want to delete this item?');
        if (c) {
            setPasswordArray(newpasswordarray);
            // localStorage.setItem('passwords', JSON.stringify(newpasswordarray));
            let res = await fetch('http://localhost:3000/', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: id })
            });
        }
    }

    const edititem = (id) => {
        let newpasswordarray = passwordarray.filter((item) => item.id !== id);
        // ab user save dbayega 
        setForm({ ...passwordarray.find((item) => item.id === id), id: id });
        setPasswordArray(newpasswordarray);
        // localStorage.setItem('passwords', JSON.stringify(newpasswordarray));
    }


    return (
        <>
            <div>
                <div className="absolute inset-0 -z-10 min-h- screen w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
            </div>
            <div className='container mx-auto max-w-5xl  py-16 ' >
                <div>
                    <h1 className='text-4xl text-black font-bold text-center' >
                        <span className=' text-purple-400'> &lt; </span>
                        Pass
                        <span className=' text-purple-400'> World / &gt; </span>
                    </h1>
                </div>
                <div className='flex flex-col p-4 gap-6  items-center '>
                    <input name='url' value={form.url} onChange={handlechange} type="text" placeholder='Enter Website URL' className='rounded-full border border-purple-400 w-full py-1 p-4' />
                    <div className='flex flex-col md:flex-row w-full justify-between gap-4'>
                        <input name='username' value={form.username} onChange={handlechange} type="text" placeholder='Enter Username' className='rounded-full border border-purple-400 w-full p-4 py-1 ' />
                        <div className='flex w-full'>
                            <input name='password' value={form.password} onChange={handlechange} type={passwordVisible ? "text" : "password"} placeholder='Enter Password' className='rounded-full border border-purple-400 w-full py-1 p-4' />
                            <span className='cursor-pointer' onClick={changevisibility}>
                                <img ref={ref} className='p-1' src="/visibility.png" width="30" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savepassword} className='flex justify-center items-center gap-2 rounded-full bg-purple-400 hover:bg-purple-300 w-28 py-2'>
                        <lord-icon
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover">
                        </lord-icon>
                        Add
                    </button>
                </div>
                <div className="passwords my-36">
                    <h2 className='p-4 font-medium text-center'>Your Passwords Shown here :</h2>
                    {passwordarray.length === 0 && <div className='flex justify-center'> <h2 className='text-center text-2xl border border-purple-300 py-1  rounded-full w-80 font-bold'>No Passwords Saved Yet</h2> </div>}
                    {passwordarray.length > 0 &&
                        <table className="table-auto w-full rounded-xl overflow-hidden ">
                            <thead className='bg-purple-300 '>
                                <tr>
                                    <th>URL</th>
                                    <th>Username</th>
                                    <th>Password</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody className='bg-purple-200 '>
                                {passwordarray.map((item, index) => {
                                    return (
                                        <tr key={index} className='text-center '>
                                            <td>
                                                <div className='flex justify-center items-center'>
                                                    <a href="{item.url}">{item.url}</a>
                                                    <div className='cursor-pointer' onClick={() => { copyitem(item.url) }}>
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/rwtswsap.json"
                                                            trigger="click"
                                                            style={{ "width": "18px", "height": "18px", "paddingTop": "4px" }}
                                                        >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td >
                                                <div className='flex justify-center items-center'>
                                                    {item.username}
                                                    <div className='cursor-pointer' onClick={() => { copyitem(item.username) }}>
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/rwtswsap.json"
                                                            trigger="click"
                                                            style={{ "width": "18px", "height": "18px", "paddingTop": "4px" }}
                                                        >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td >
                                                <div className='flex justify-center items-center'>
                                                    {item.password}
                                                    <div className='cursor-pointer' onClick={() => { copyitem(item.password) }}>
                                                        {/* arrw function isliye taaki sirf click krne pr hi chalee */}
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/rwtswsap.json"
                                                            trigger="click"
                                                            style={{ "width": "18px", "height": "18px", "paddingTop": "4px" }}
                                                        >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td >
                                                <div className='flex justify-center items-center'>
                                                    <div className='cursor-pointer gap-4 mx-2' onClick={() => { deletitem(item.id) }}>
                                                        {/* arrw function isliye taaki sirf click krne pr hi chalee */}
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/skkahier.json"
                                                            trigger="click"
                                                            style={{ "width": "18px", "height": "18px", "paddingTop": "4px" }}>
                                                        </lord-icon>
                                                    </div>
                                                    <div className='cursor-pointer gap-4' onClick={() => { edititem(item.id) }}>
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/xljvqlng.json"
                                                            trigger="click"
                                                            style={{ "width": "18px", "height": "18px", "paddingTop": "4px" }}>
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    }
                </div>
            </div >
        </>
    )
}

export default manager
