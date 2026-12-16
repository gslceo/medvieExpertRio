import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, InputNumber, Radio, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import {Container, Row, Col} from "react-bootstrap";

const SetSerologie = ({candidat, handler , update=false}) => {

    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [file, setFile] = useState(null);  
    const [widalTh, setWidalTh] = useState(0);
    const [widalTo, setWidalTo] = useState(0);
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

    const handleThChange = (v) => {
        setWidalTh(v);
    }
    const handleToChange = (v) => {
        setWidalTo(v);
    }
    const onFinish = (values) => {
        setErrorMessage('');
        setIsFormProcessing(true);
        let formData = new FormData();  
        formData.append("user_id", Common.currentUser.id);
        formData.append("customer_id", candidat.id);
        formData.append("aghbs", values.aghbs);
        formData.append("agp26", values.agp26); 
        formData.append("crp", values.crp);
        formData.append("achcv", values.achcv); 
        let achcv_val = (values.achcv == "" || values.achcv == 'undefined') ? null : values.achcv;  
        formData.append("achcv", achcv_val); 
        formData.append("widal_th", values.widal_th); 
        formData.append("widal_to", values.widal_to); 
        formData.append("widal_comment_th", values.widal_comment_th);     
        formData.append("widal_comment_to", values.widal_comment_to);     

        axios.post(Common.baseApiUrl+"setserologie", formData)    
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
        if(update==true) {
            form.setFieldsValue({
                aghbs : candidat.laboratory_result.serologie != null ? candidat.laboratory_result.serologie.aghbs : "",
                agp26 : candidat.laboratory_result.serologie != null ? candidat.laboratory_result.serologie.agp26 : "",
                crp : candidat.laboratory_result.serologie != null ? candidat.laboratory_result.serologie.crp : "",
                achcv : candidat.laboratory_result.achcv != null ? parseInt(candidat.laboratory_result.serologie.achcv) : "",
                widal_th : candidat.laboratory_result.serologie != null ? candidat.laboratory_result.serologie.widal_th : "",
                widal_to : candidat.laboratory_result.serologie != null ? candidat.laboratory_result.serologie.widal_to : "",
                widal_comment_th : candidat.laboratory_result.serologie != null ? candidat.laboratory_result.serologie.widal_comment_th : "",
                widal_comment_to : candidat.laboratory_result.serologie != null ? candidat.laboratory_result.serologie.widal_comment_to : "",
            })  
        }
            form.setFieldsValue({comment: ""});  
    },[])  
    return(
        <>    
              <Form form={form} layout='vertical' onFinish={onFinish}> 
                {errorMessage.length>0 &&
                    <Form.Item>
                        <Alert type="error" message={errorMessage} banner/>
                    </Form.Item>   
                } 
                <Form.Item label="AgHbs" name='aghbs'>
                    <Input/>    
                </Form.Item>
                <Form.Item label="Agp26" name='agp26'>
                    <Input/>    
                </Form.Item> 
                <Form.Item label="CRP" name='crp'>
                    <Input/>    
                </Form.Item>
                <Form.Item label="AchCV" name='achcv'> 
                    <Radio.Group buttonStyle="solid"> 
                        <Radio.Button value={0}>NEGATIF</Radio.Button>
                        <Radio.Button value={1}>POSITIF</Radio.Button> 
                    </Radio.Group> 
                </Form.Item> 
                <fieldset>
                    <legend>WIDAL</legend>
                        <Form.Item label="TH" name='widal_th'> 
                            <Radio.Group onChange={handleThChange} buttonStyle="solid"> 
                                <Radio.Button value={0}>NEGATIF</Radio.Button>
                                <Radio.Button value={1}>POSITIF</Radio.Button> 
                            </Radio.Group> 
                        </Form.Item>
                        <Form.Item label="Si TH positif" name='widal_comment_th'> 
                            <Radio.Group buttonStyle="solid"> 
                                <Radio.Button value="1/200">1/200</Radio.Button>
                                <Radio.Button value="1/400">1/400</Radio.Button> 
                                <Radio.Button value="1/600">1/600</Radio.Button> 
                            </Radio.Group> 
                        </Form.Item> 
                        <Form.Item label="TO" name='widal_to'> 
                            <Radio.Group onChange={handleToChange} buttonStyle="solid"> 
                                <Radio.Button value={0}>NEGATIF</Radio.Button> 
                                <Radio.Button value={1}>POSITIF</Radio.Button> 
                            </Radio.Group> 
                        </Form.Item>
                        <Form.Item label="Si TO positif" name='widal_comment_to'> 
                            <Radio.Group buttonStyle="solid"> 
                                <Radio.Button value="1/200">1/200</Radio.Button>
                                <Radio.Button value="1/400">1/400</Radio.Button> 
                                <Radio.Button value="1/600">1/600</Radio.Button> 
                            </Radio.Group>  
                        </Form.Item> 
                </fieldset>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SetSerologie;  