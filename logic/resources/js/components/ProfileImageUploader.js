import React, {useState} from "react";
import ImgCrop from 'antd-img-crop';
import {Upload, Alert, Button, Modal} from 'antd';


const ProfileImageUploader = ()=>{
    const user = JSON.parse(localStorage.getItem('userData'));
    const [isLogoAdded, setIsLogoAdded] = useState(false);
    const [fileList, setFileList] = useState([
        {
            uid: '-1',
            name: 'image.png',
            status: 'done',
            url: user.avatar, 
          }
    ]);    
    const [uploadStatus, setUploadStatus] = useState(1); 
    const [serverResponse, setServerResponse] = useState(''); 
    const onChange = ({file: newFile, fileList: newFileList, event : e}) => {
        setFileList(newFileList);
        //console.log(e.toString());
        if(newFile.status === 'done'){ 
          setServerResponse(newFile.response.message);
          if(newFile.response.status == '200'){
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
          axios.post('https://guineeconnect.com/api/deleteuserphoto/'+user.id.toString())
          .then(response=>{
              console.log(response.data.message);    
          }).catch(error=>{ 
              console.log('somme error');
          });        
      }
    return( 
        <>
            <ImgCrop rotate>
                <Upload
                    action={'https://guineeconnect.com/api/adduserphoto/'+user.id.toString()}
                    listType="picture-card" 
                    fileList={fileList} 
                    name='avatar'
                    onChange={onChange} 
                    onPreview={onPreview} 
                    onRemove={onRemove} 
                >
                    {fileList.length < 1 && '+ photo'} 
                </Upload>
            </ImgCrop>
            <br/>
            <br/>
              {(isLogoAdded)? <Alert banner closable style={{ marging: '5px 0px', fontSize: '14px'}} message={serverResponse} type="success" showIcon /> : <span/>}
              {(uploadStatus == 0)? <Alert banner closable style={{ marging: '5px 0px', fontSize: '14px'}} message={serverResponse} type="error" showIcon /> : <span/>}
            <br/>
        </>
    );
}
export default ProfileImageUploader;