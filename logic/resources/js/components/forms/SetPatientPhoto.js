import React, {useState} from "react";
import ImgCrop from 'antd-img-crop';
import {Upload, Alert, Button, Modal} from 'antd';
import Common from "../includes/Common";

const SetPatientPhoto = ({patient, terminateHandler}) => {
    const [fileList, setFileList] = useState([]);
    const [isLogoAdded,setIsLogoAdded] = useState(false);
    const [uploadStatus, setUploadStatus] = useState(1); 
    const [serverResponse, setServerResponse] = useState(''); 
    const onChange = ({file: newFile, fileList: newFileList, event : e}) => {
        setFileList(newFileList);
        if(newFile.status === 'done'){ 
          setServerResponse(newFile.response.message);
          if(newFile.response.status == 200){
            setIsLogoAdded(true);  
          }else{
            setUploadStatus(0);
          } 
        }    
      };
      const onPreview = async file => {
        let src = file.url;
        if (!src) {
          src = await new Promise(resolve => {
            const reader = new FileReader();
            reader.readAsDataURL(file.originFileObj);
            reader.onload = () => resolve(reader.result);
          }); 
        }  
        const image = new Image(); 
        image.src = src;
        const imgWindow = window.open(src); 
        imgWindow.document.write(image.outerHTML); 
      };
      const onRemove = (file) => {
          axios.post(Common.baseApiUrl+'removepatientphoto/'+patient.id.toString()+'/'+patient.account_id.toString())
          .then(response=>{
              console.log(response.data.message);    
          }).catch(error=>{ 
              console.log('somme error');
          });        
      }
    return(
        <>
            <p>
                Choissisez une photo pour <b>mieux identifier votre patient</b>
            </p>
            <ImgCrop rotate>
                <Upload 
                    action={Common.baseApiUrl+'setpatientphoto/'+patient.id.toString()+'/'+patient.account_id.toString()+'/'+Common.currentUser.id}
                    fileList={fileList}
                    listType="picture-card"
                    name='photo' 
                    onChange={onChange} 
                    onPreview={onPreview} 
                    onRemove={onRemove} 
                    maxCount={1} 
                >
                    {fileList.length < 1 && '+ Photo'}
                </Upload>
                </ImgCrop>
                <div style={{padding: '10px', textAlign: 'center'}}>
                    <Button type='primary' onClick={terminateHandler}>Terminer</Button>
                </div> 
        </>
    );
}
export default SetPatientPhoto;