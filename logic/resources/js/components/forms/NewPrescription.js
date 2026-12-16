import React, {useEffect, useState} from "react";
import {Radio, Form, Button, Checkbox, message, Divider,Alert, Descriptions} from 'antd';
import {Container, Col, Row} from "react-bootstrap";
import Common from "../includes/Common"; 

const NewPrescription = ({patient = null, check=null}) => {
    const [bilanOptions, setBilanOptions] = useState([]);
    const [deptOptions, setDeptOptions] = useState([]);
    const [deptData, setDeptData] = useState([]);
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [itemsData, setItemsData] = useState([]);
    const [itemsOptionsData, setItemsOptionsData] = useState([]);

    const onFinish = (values) => { 
        setIsFormProcessing(true);
        setErrorMessage("");
        setSuccessMessage("");

        let formData = new FormData();
        formData.append("bilan", values.bilan);
        if(check==null)
            formData.append("medical_check_id", null );
        else
            formData.append("medical_check_id", check.id);
            formData.append("user_id", Common.currentUser.id); 
        axios.post(Common.baseApiUrl+"setbilan", formData)
            .then(response => {
                window.scrollTo({ top: 0, behavior: 'smooth' });    
                if(response.data.status == 200) {
                    setSuccessMessage("Bilan(s) prescrit avec succès");
                }else { 
                    setErrorMessage(response.data.message);
                }
            }).catch(error => {
                setErrorMessage("Une erreur est survenue");
            }).finally(() => {
                setIsFormProcessing(false);
            });
    }   
    const handleDeptChange = (e) => {
        setItemsOptionsData([]);
        let ar = deptData.filter(d => d.id.toString() == e.target.value); 
        if(ar.length > 0) {
            ar.forEach(d => {
                d.services.forEach(s => { 
                    setItemsOptionsData(prev => [...prev, s]); 
                });
            });
        }
    }
    const [form] = Form.useForm();
    useEffect(() => {
        axios.get(Common.baseApiUrl+'getservicetree')
        .then(response => {
            if(response.data.status == 200){ 
                let ars = response.data.services.filter(d => d.type == 2);
                ars.forEach(d => {   
                    setDeptOptions(prev => [...prev, {label: d.label, value: d.id}]);
                    setDeptData(prev => [...prev, d]);
                    d.services.forEach(s => { 
                        setItemsData(prev => [...prev, s]);
                        s.medical_items.forEach(m => {  
                           setBilanOptions(prev => [...prev, {label: m.label, value: m.id }]); 
                        }) 
                    })         
                });
            }
        }).catch(error => { 
            message.error({content: 'Une erreur est survenue', delay: 4});
        }).finally(() => { 

        }); 
    }, [])
    return( 
        <>   
                <Container fluid>
                    <Row>
                        <Col lg={3} md={3}>
                            <div className="cool-radius" style={{background: '#FCD013'}}>
                                <Descriptions title={<b>CONSULTATION</b>} column={1}>
                                    <Descriptions.Items label={<b>Nom</b>}>{patient.lastname}</Descriptions.Items>
                                    <Descriptions.Items label={<b>Prénom</b>}>{patient.firstname}</Descriptions.Items>
                                    <Descriptions.Items label={<b>Plaintes</b>}>{check.plaintes}</Descriptions.Items>
                                </Descriptions>
                            </div> 
                        </Col> 
                        <Col lg={9} md={9}>       
                            <Form layout="horizontal" form={form} onFinish={onFinish}> 
                                <Form.Item name="department"> 
                                    <Radio.Group onChange={handleDeptChange} options={deptOptions} optionType="button" buttonStyle="solid" />
                                </Form.Item> 

                                {errorMessage.length>0 && <Alert type="error" message={errorMessage} banner/>}
                                {successMessage.length>0 && <Alert type="success" message={successMessage} banner/>}

                                <Form.Item name="bilan" rules={[{required: true, message: "Veuillez choisir une option"}]}>
                                    <Checkbox.Group name="bilan">   
                                    {itemsOptionsData.map(i => 
                                        <div style={{borderBottom: '1px solid #FCD013', margin: '10px 0px', padding: '25px 15px'}} key={i.id}> 
                                            <h5 style={{color: '#2658A4', textTransform: 'uppercase'}}><b>{i.label}</b></h5> 
                                                {i.medical_items.filter(m => m.service_id == i.id).map(e =>  
                                                    <Checkbox key={e.id} value={e.id}><b style={{textTransform: 'uppercase'}}>{e.label}</b></Checkbox>
                                                    )}             
                                        </div>
                                        )}    
                                    </Checkbox.Group>
                                </Form.Item>    
                                <Form.Item> 
                                    <Button disabled={itemsOptionsData.length==0} htmlType="submit" type="primary">Prescrire le bilan</Button>
                                </Form.Item>
                            </Form>
                        </Col>
                    </Row>
                </Container>
        </>
    );
}
export default NewPrescription;