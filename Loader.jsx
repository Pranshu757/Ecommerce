import React from 'react'
import { Bars } from "react-loading-icons";
const Loader = () => {
  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',marginTop:'150px'}}>
      <Bars />
    </div>
  );
}

export default Loader