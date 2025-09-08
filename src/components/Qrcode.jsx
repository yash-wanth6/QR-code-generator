import { useState } from 'react';
import './Qrcode.css'
export const Qrcode = () => {
    const [img,setimg] = useState("");
    const [loading,setloading]=useState(false);
    const [qrdata,setqrdata]=useState("");
    const [qrsize,setqrsize]=useState(150);

    async function generateqr(){
        setloading(true);
        try{
          const url =`https://api.qrserver.com/v1/create-qr-code/?size=${qrsize}x${qrsize}&data=${encodeURIComponent(qrdata)}`;
          setimg(url)
        }catch(err){
          console.log("Error while generating Qr code : ",error );
        }finally{
          setloading(false);
        }
    }

    function downloadqr(){
      fetch(img).then((response)=> response.blob()).then((blob)=>{
        const link = document.createElement("a");
        link.href=URL.createObjectURL(blob);
        link.download = `qrcode${qrdata}.png`
        document.body.appendChild(link)
        link.click();
        document.body.removeChild(link);
      });

    }
  return (
    <div className='container'>
        <h1>Qr code Generator</h1>
        {img &&<img src={img} alt="img" className='img'/>}
        {loading && <h3>Please wait...</h3>}
        <div>
            
            <label htmlFor="qrdata" className='label'>Enter your qrcode data </label>
            <input type="text" name='qrdata' className='qrinput' value={qrdata} onChange={(e)=>setqrdata(e.target.value)}/>
            <label htmlFor="qrsize" className='label'>Enter your size</label>
            <input type="text" name='qrsize' className='qrsize'  onChange={(e)=>setqrsize(e.target.value)}/>
            <br />
            <button className="generateqr" onClick={generateqr} disabled={loading}>Generate QR code</button>
            <button className="downloadqr" onClick={downloadqr}>Download Qr code</button>
            <h6>Designed by Darkchoco</h6>
        </div>

    </div>
  )
}
