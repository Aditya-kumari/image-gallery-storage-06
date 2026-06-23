import React from 'react'
import 'animate.css';
import { Download, Trash2Icon, Upload } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import { useImageStore } from './zustand/useImageStore';
const FIVE_MB = (5 * 1024 * 1024)

const App = () => {
  const { images, setImage, deleteImage } = useImageStore()

  const chooseFile = (e) => {
    const file = e.target.files[0];

    if (!file.type.startsWith("image/")) {
      return toast.error("Please select an image file", {
        position: "top-center",
      });
    }

    if (file.size > FIVE_MB) {
      return toast.error("File size too large. Upload less than 5MB", {
        position: "top-center",
      });
    }

    const fileReader = new FileReader()
    fileReader.readAsDataURL(file)
    fileReader.onload = () => {
      setImage({
        id: Date.now(),
        name: file.name,
        size: file.size,
        binary: fileReader.result,
        createdAt: new Date()
      })
      toast.success("New image added !")
    }

  };

  const downloadImage = (item) =>{
    const a = document.createElement("a")
    a.href = item.binary
    a.download = item.name
    a.click()
    a.remove()
  }
  return (
    <div className='bg-gray-100 min-h-screen lg:px-0 px-8' >
      <div className='lg:w-9/12 mx-auto py-10 space-y-8'>
        <h1 className='text-4xl font-bold text-center'>Image Storage</h1>
        <button className='w-full relative hover:scale-110 cursor-pointer transition-transform duration-300 lg:w-8/12 mx-auto border-2 border-dashed border-white flex gap-2 flex-col items-center text-white py-10 rounded-xl bg-[linear-gradient(308deg,_#00c6ff,_#0072ff,_hsl(147.3,_64.88686128367682%,_43.035687492752146%))]'>
          <Upload className='w-16 h-16' />
          <h1 className='text-xl font-medium'>Click me to add an image</h1>
          <input
            className='absolute top-0 left-0 w-full h-full rounded-xl opacity-0'
            type='file'
            onChange={chooseFile}
          />
        </button>

        <div className='grid lg:grid-cols-4 sm:grid-cols-2 gap-8'>
          {
            images.map((item, index) => (
              <div key={index} className='overflow-hidden'>
                <img
                  src={item.binary}
                  className='hover:scale-110 transition-transform duration-300 hover:shadow-lg  w-full h-[150px] object-cover rounded-t-xl'
                />
                <div className='bg-white p-3 rounded-b-xl'>
                  <h1 className='font-semibold'>{item.name}</h1>
                  <p>{((item.size / 1024) / 1024).toFixed(1)}Mb</p>
                  <div className='mt-3 flex gap-3'>
                    <button onClick={()=>downloadImage(item)} className='hover:bg-cyan-500 hover:scale-110 transition-transform duration-300 w-8 h-8 bg-green-400 rounded flex items-center justify-center text-white'>
                      <Download />
                    </button>
                    <button onClick= {()=>deleteImage(item.id)} className='hover:bg-pink-500 hover:scale-110 transition-transform duration-300 w-8 h-8 bg-rose-400 rounded flex items-center justify-center text-white'>
                      <Trash2Icon />
                    </button>

                    
                  </div>
                </div>

              </div>
            ))
          }
        </div>

      </div>
      <ToastContainer />
    </div>
  )
}

export default App
