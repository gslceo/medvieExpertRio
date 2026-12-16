import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';

const SaveMedicalQuestions = ({candidat, handler}) => {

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
        formData.append("comment", values.comment);
        formData.append("attached_file", file);

        axios.post(Common.baseApiUrl+"setmedicalcheck", formData)   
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
            form.setFieldsValue({comment: ""}); 
    },[])
    return(
        <>   
            <div style={{padding: "20px", background: "#E82E44", borderRadius: "0px 7px 7px 7px", color: "#FFFFFF"}}>
                Sauvegarder les donnés de controle médical pour le candidat <b>{candidat.name}</b>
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
                            <Button type="primary" icon={<UploadIcon size={20} />}><b>JOINDRE LE FORMULAIRE</b></Button> 
                        </Upload> 
                </Form.Item>
                <Form.Item name="comment" label="Commentaire">
                    <Input.TextArea  autoSize={{minRows: 9, maxRows: 12}}/>
                </Form.Item>  
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SaveMedicalQuestions; 