import { useState } from "react"

export default function Show(){

    const [show, setShow]= useState(false)
    return(
        <div className="btn">
          {
            show&&(
            <p>This is a message...</p>
            )
          }

          <button onClick={()=>setShow(!show)}>
            {
              show?"hide":"Show"
            }
          </button>
        </div>
    )
}