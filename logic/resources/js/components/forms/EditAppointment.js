import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, DatePicker, Select, Radio, InputNumber, Switch} from "antd";
import Common from "../includes/Common";
import dayjs from "dayjs";

const {TextArea} = Input;
const EditAppointment = ({appointment, handler}) => { 
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [companyList, setCompanyList] = useState([]);
    const [sendAlert, setSendAlert] = useState(1);
    const [form] = Form.useForm();

    const onSendAlertChange = (checked) => {
        setSendAlert(checked); 
    } 

    const onFinish = (values) => {
        setIsFormProcessing(true);
        setSuccessMessage('');
        setErrorMessage('');
        axios.post(Common.baseApiUrl+'editappointment', {id: appointment.id.toString(), send_alert: sendAlert.toString(), candidates_count: values.candidates_count, company_id: values.company_id, reason: values.reason, date: values.date, comment: values.comment, priority: values.priority, user_id : Common.currentUser.id})
            .then(response => {
                if(response.data.status == 200) { 
                    setSuccessMessage("Rendez-vous enregistré avec succès");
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
        setIsDataLoading(true);
        form.setFieldsValue({
            priority: appointment.priority,
            reason: appointment.reason,
            comment: appointment.comment,
            company_id: appointment.company_id,
            date : dayjs(appointment.date),
            candidates_count: appointment.candidates_count,
        });
        axios.get(Common.baseApiUrl+'getcompanylist') 
            .then(response => { 
                if(response.data.status==200){
                    setCompanyList([]); 
                    response.data.companyList.forEach(c => {
                        setCompanyList(prev => [...prev, {value: c.id, label: c.label}]);
                    }); 
                }else{ 
                    message.error({content: 'Une erreur est survenue', delay: 4});
                } 
            }).catch(error => {   
                message.error({content: 'Une erreur est survenue', delay: 4}); 
            }).finally(() => {    
                setIsDataLoading(false);
            });  
    },[]); 
    return(
        <>
            {errorMessage.length!=0 && <Alert message={errorMessage} type='error' banner/>}
            {successMessage.length!=0 && <Alert message={successMessage} type='success' banner/>}
            <Form form={form} style={{color: '#EEE'}} onFinish={onFinish} layout="vertical">
                <Form.Item name="company_id" label="Société" rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Select
                        placeholder="Choisir une société"
                        options={companyList}/> 
                </Form.Item>
                <Form.Item name="reason" label="Motif" rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Select 
                        options={[{ 
                            label: "VISITE ANNUELLE",
                            value: 0,
                        },
                        {
                            label: "PREAMBAUCHE",
                            value: 1,
                        },
                        {
                            label: "PERMIS DE TRAVAIL",
                            value: 2,
                        },
                        {
                            label: "TRAVAILLEUR JOURNALIER",
                            value: 3,
                        }
                        ]}/>
                </Form.Item>
                <Form.Item name="date" label="Date prévue" rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <DatePicker showTime placeholder="Choisir une date"/> 
                </Form.Item> 
                <Form.Item name="priority" label="Priorié">
                    <Radio.Group
                            optionType="button"
                            buttonStyle="solid"
                            options={[
                                {
                                    label: "FAIBLE",
                                    value: 0,
                                },
                                {
                                    label: "NORMALE",
                                    value: 1,
                                }, 
                                {
                                    label: "ELEVEE",
                                    value: 2,
                                },
                            ]}
                        />
                </Form.Item>
                <Form.Item name="candidates_count" rules={[{required: true, message: "Ce champ est obligatoire"}]}>
                    <InputNumber/>
                </Form.Item>
                <Form.Item name="comment" label="Commentaires">
                    <TextArea autoSize/>
                </Form.Item>
                <Form.Item label="Envoyer l'alerte">
                    <Switch defaultChecked onChange={onSendAlertChange}/>   
                </Form.Item>
                <Form.Item> 
                    <Button loading={isFormProcessing} type="primary" htmlType="submit"><b>VALIDER</b></Button> 
                </Form.Item> 
            </Form>
        </>
    );
}
export default EditAppointment;