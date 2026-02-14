import React from 'react';
import './Searchlist.css';
import {FaSearch} from 'react-icons/fa';

const Searchlist=({setSearchquery,Tiltlearray})=> {
    return (
        <>
        <div className="Container_SearchList">
            {
                Tiltlearray.map((m)=>{
                   return  <p key={m} className='titleItem'  onClick={()=>setSearchquery(m)} >
                      <FaSearch/> {m}
                    </p>
                })
            }
        </div>
        </>
    )
}

export default Searchlist
