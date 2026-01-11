import React from 'react'

const BgChange = () => {
    let color = ['black', 'blue', 'green', 'yellow', 'red', 'purple', 'pink', 'orange']
    return (
        <div className="flex flex-col gap-4 items-center justify-center">
            <div className='bg-change w-[100px] h-[100px] border border-black shadow-2xl'>
            </div>
            <div className='flex gap-3.5'>
                {color.map((col) => (
                    <button
                        key={col}
                        className='cursor-pointer border border-bla'
                        onClick={ () => {
                            document.querySelector('.bg-change').style.backgroundColor = col
                        }}
                    >
                        {col}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default BgChange