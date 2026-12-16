import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, Alert, Tag, Upload, DatePicker, Select, } from 'antd';
import {Row, Col, Container} from "react-bootstrap";
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import moment from "moment";
import dayjs from "dayjs";
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

const EditVaccin = ({vaccin=null, handler}) => {

    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [file, setFile] = useState(null);  
    const [showLabel, setShowLabel] = useState(false);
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
        Object.entries(values).forEach(([key, value]) => {  
            formData.append( 
            key, 
            value === undefined || value === 'undefined' || value === '' || value === "null" || value === null ? '' : value  
            );
        });
        formData.append("user_id", Common.currentUser.id);   
        formData.append("vaccin_process_id", vaccin.id); 
        formData.append("customer_id", vaccin.customer_id);    
        //formData.append("attached_file", file);  

        axios.post(Common.baseApiUrl+"editvaccin", formData)     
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
        if(vaccin==null)
            return; 
            form.setFieldsValue({
                label : vaccin.label,  
                unit: vaccin.unit, 
                first_dose : vaccin.first_dose && dayjs(vaccin.first_dose) ,  
                recall_first : vaccin.recall_first && dayjs(vaccin.recall_first) ,  
                recall_second : vaccin.recall_second && dayjs(vaccin.recall_second) ,  
                comment: vaccin.comment,
            }) 
    },[])  
    return(
        <>   
            <div style={{padding: "20px", background: "#B7693F", borderRadius: "0px 7px 7px 7px", color: "#FFFFFF"}}>
                Candidat : <b>{vaccin.customer && vaccin.customer.name}</b> 
            </div>
            <br/>
              <Form size="large" form={form} layout='vertical' onFinish={onFinish}>  
                {errorMessage.length>0 &&
                    <Form.Item>  
                        <Alert type="error" message={errorMessage} banner/> 
                    </Form.Item>
                } 
                <fieldset style={{background: "#EEF5F1", padding: "5px 15px", borderRadius: "8px"}}>   
                    <legend style={{fontWeight: "bolder", color: "#E82E44", fontSize: "18px"}}>Infos vaccin</legend> 
                        <Row>
                            <Col lg={12} md={12}>
                                <Form.Item name="label" label="Vaccin" rules={[{required:true, message: 'Champs obligatoire'}]}>
                                    <Select  
                                        onChange={(v) => {
                                            v == 0 ? setShowLabel(true) : setShowLabel(false);
                                        }}
                                        options={[
                                            {
                                                value: "HEPATITE B",
                                                label: "HEPATITE B",
                                            },
                                            { 
                                                value: "COQUELLUCHE",
                                                label: "COQUELLUCHE",
                                            },
                                            {
                                                value: "TETANOS",
                                                label: "TETANOS",
                                            },
                                            {
                                                value: "DIPHTHERIE",
                                                label: "DIPHTHERIE",
                                            },
                                            {
                                                value: "HAEMOPHILUS INFLUENZAE",
                                                label: "HAEMOPHILUS INFLUENZAE",
                                            },
                                            {
                                                value: "F. TYPHOIDE", 
                                                label: "F. TYPHOIDE",
                                            },
                                            {
                                                value: "MENINGITE",
                                                label: "MENINGITE",
                                            },
                                            {
                                                value: "F. JAUNE",
                                                label: "F. JAUNE",
                                            },
                                            {
                                                value: "HEPATITE A",
                                                label: "HEPATITE A",
                                            },
                                            {
                                                value: "POLIOMYELITE",
                                                label: "POLIOMYELITE",
                                            },
                                            {
                                                value: "ROUGEOLE",
                                                label: "ROUGEOLE", 
                                            },
                                            {
                                                value: "VARICELLE",
                                                label: "VARICELLE",
                                            }
                                            ,
                                            {
                                                value: 0 ,
                                                label: "AUTRE",
                                            },
                                        ]}
                                    />
                                </Form.Item>  
                            </Col>
                        </Row>
                        {showLabel && 
                            <Row>
                                <Col lg={12} md={12}>
                                    <Form.Item name="other_label" label="Nom du vaccin"> 
                                        <Input/>   
                                    </Form.Item>   
                                </Col>
                            </Row>
                        }
                        <Row>
                            <Col lg={12} md={12}>
                                <Form.Item name="first_dose" label="1ère Dose"> 
                                    <DatePicker style={{width: "100%"}} format="DD/MM/YYYY"/>  
                                </Form.Item>  
                            </Col>
                        </Row>
                        <Row>
                            <Col lg={12} md={12}>
                                <Form.Item name="recall_first" label="Rappel 1"> 
                                        <DatePicker style={{width: "100%"}} format="DD/MM/YYYY"/>
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row> 
                            <Col lg={12} md={12}>
                                <Form.Item name="recall_second" label="Rappel 2">
                                    <DatePicker style={{width: "100%"}} format="DD/MM/YYYY"/>  
                                </Form.Item> 
                            </Col>
                        </Row>
                            <Form.Item name="comment" label="Observation"> 
                                <Input.TextArea  autoSize={{minRows: 2, maxRows: 12}}/>
                        </Form.Item>
                </fieldset> 
                <br/>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>MODIFIER</b></Button>
                </Form.Item> 
              </Form>  
        </> 
    );
}
export default EditVaccin;  