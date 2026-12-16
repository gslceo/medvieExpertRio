import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
 
const AddIdFile = ({candidat, handler, update=false}) => {

    const [isFormProcessing, setIsFormProcessing] = useState(false); 
    const [errorMessage, setErrorMessage] = useState('');
    const [file, setFile] = useState(null); 
    const [form] = Form.useForm(); 
    
    const props = {
        onRemove: file => {         
          setFile(null);  
        }, 
        beforeUpload: file => {  
          setFile(file);  
          return false; 
        },
        accept: ".pdf",
        maxCount : 1,
      };

    const onFinish = (values) => {
        setErrorMessage('');
        setIsFormProcessing(true);
        let formData = new FormData();  
        formData.append("user_id", Common.currentUser.id); 
        formData.append("customer_id", candidat.id); 
        formData.append("id_file", file);
 
        axios.post(Common.baseApiUrl+"setidfile", formData)     
            .then(response => { 
                if(response.data.status == 200) {      
                    handler(); 
                }else{
                    setErrorMessage(response.data.message);  
                }    
            }).catch(error => {   
                    setErrorMessage("Une erreur est survenue"); 
            }).finally(() => {   
                setIsFormProcessing(false);
            }); 
    }
    useEffect(() => {
        if(update==true){ 
            form.setFieldsValue({comment: candidat.ecg.comment});    
        }
    },[])  
    return(
        <>   
            <div style={{padding: "20px", background: "#E82E44", borderRadius: "0px 7px 7px 7px", color: "#FFFFFF"}}>
                Sauvegarder la pièce d'identité pour le candidat <b>{candidat.name}</b>  
            </div>
            <br/>
              <Form form={form} layout='vertical' onFinish={onFinish}> 
                {errorMessage.length>0 &&
                    <Form.Item>
                        <Alert type="error" message={errorMessage} banner/>
                    </Form.Item>
                } 
                <Form.Item>
                        <Upload {...props}> 
                            <Button type="primary" icon={<UploadIcon size={20} />}><b>JOINDRE LE FICHIER</b></Button> 
                        </Upload> 
                </Form.Item>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
} 
export default AddIdFile; 