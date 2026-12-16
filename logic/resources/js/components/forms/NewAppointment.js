import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, DatePicker} from "antd";
import Common from "../includes/Common";

const NewAppointment = ({handler}) => {
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const onFinish = (values) => {
        setIsFormProcessing(true);
        setSuccessMessage('');
        setErrorMessage('');
        axios.post(Common.baseApiUrl+'setappointment', {patient_id: values.patient_id, reason: values.reason, date: values.date, user_id : Common.currentUser.id})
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
    return(
        <>
            {errorMessage.length!=0 && <Alert message={errorMessage} type='error' banner/>}
            {successMessage.length!=0 && <Alert message={successMessage} type='success' banner/>}
            <h5>NOUVEAU RENDEZ-VOUS</h5>
            <Form style={{color: '#EEE'}} onFinish={onFinish} layout="vertical">
                <Form.Item name="patient_id" label="ID patient/Téléphone" rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Input placeholder="Entrez ID patient ou numero de téléphone"/>
                </Form.Item>
                <Form.Item name="reason" label="Motif" rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Input placeholder="Entrez le motif ici"/>
                </Form.Item>
                <Form.Item name="date" label="Date" rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <DatePicker placeholder="Choisir une date"/>
                </Form.Item>
                <Form.Item>
                    <Button loading={isFormProcessing} type="default" htmlType="submit">Valider</Button>
                </Form.Item>
            </Form>
        </>
    );
}
export default NewAppointment;