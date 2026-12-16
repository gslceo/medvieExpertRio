import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

const {TextArea} = Input;

const SaveImData = ({candidat, command = 0, handler}) => {

    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [file, setFile] = useState(null);  
    const [imageFile, setImageFile] = useState(null); 
    const [resultString, setResultString] = useState(`
        <div>
              <ul>
                <li>Absence de foyer parenchymateux organisé évident.</li>
                <li>ICT normal, mésurant 0.44.</li> 
                <li>Pas d'épanchement pleural ni médiastinal.</li>
                <li>Intégrité du cadre osseux thoracique.</li>        
              </ul> 
            </div>
      `);
    const [firstRender, setFirstRenderer] = useState(true);
    const editor = useEditor({
        extensions: [StarterKit],
        content: resultString,
      });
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

      const imProps = {
        onRemove: file => {         
          setImageFile(null);  
        }, 
        beforeUpload: file => {  
          setImageFile(file);  
          return false; 
        },
        accept: ".jpg,.png,.jpeg",
        maxCount : 1, 
      };
    const onFinish = (values) => {
        setErrorMessage('');
        setIsFormProcessing(true);
        let formData = new FormData();  
        formData.append("user_id", Common.currentUser.id); 
        formData.append("customer_id", candidat.id);
        formData.append("command", command); 
        if(command==0) { 
          formData.append("image_file", imageFile); 
        } else{
          formData.append("conclusion", values.conclusion);   
          formData.append("result", editor.getHTML());
        } 

        axios.post(Common.baseApiUrl+"setimdata", formData)    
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
        if(candidat.im_result_id != null) {
            form.setFieldsValue({
              conclusion: candidat.im_result.conclusion, 
            }) 
            setResultString(candidat.im_result.result);  
        }else{
          form.setFieldsValue({conclusion: "Aspect radiographique normal du Thorax"});    
        }   
    },[])  
    return(
        <>    
            <div style={{padding: "20px", background: "#E82E44", borderRadius: "0px 7px 7px 7px", color: "#FFFFFF"}}>
                Sauvegarder les donnés d'imagerie pour le candidat <b>{candidat.name}</b> 
            </div>
            <br/>
              <Form form={form} layout='vertical' onFinish={onFinish}>  
                {errorMessage.length>0 && 
                    <Form.Item>
                        <Alert type="error" message={errorMessage} banner/>
                    </Form.Item>
                }   
                {command==0 ?
                  <Form.Item>  
                        <Upload {...imProps}>   
                            <Button type="primary" icon={<UploadIcon size={20} />}><b>JOINDRE LE FICHIER (IMAGE)</b></Button> 
                        </Upload>   
                  </Form.Item>
                  :
                  <>
                    <Form.Item label="Résultat">
                        <EditorContent editor={editor} className="tiptap"/>
                    </Form.Item> 
                    <Form.Item name="conclusion" label="Conclusion">    
                        <TextArea  autoSize={{minRows: 9, maxRows: 12}}/>  
                    </Form.Item>   
                    </>
                }
                <Form.Item>    
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SaveImData; 