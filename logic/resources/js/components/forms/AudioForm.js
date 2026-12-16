import React, {useState} from "react";
import {Form, InputNumber, Alert, Button} from 'antd';
import Common from "../includes/Common";

const AudioForm = ({candidat, handler}) => {   
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const onFinish = (values) => {
        setIsFormProcessing(true);
        axios.post(Common.baseApiUrl+'processaudio', {hcright: values.hcright, hcleft: values.hcleft, cid : candidat.id, aid: Common.currentUser.id,})
            .then(response => {    
                if(response.data.status == 200){  
                    handler(); 
                }else{  
                    setErrorMessage(response.data.message);
                }
            }).catch(error => { 
                    setErrorMessage('Une erreur est survenue')
            }).finally(() => {
                setIsFormProcessing(false); 
            });
    } 
 
    return(
        <>
            <div className="pad cool-radius" style={{background: '#FFDE08', padding: '10px'}}>  
                                        <p>
                                            <b>RNC : </b>{candidat.rnc}<br/> 
                                            <b>Prénom: </b>{candidat.firstname}<br/>  
                                            <b>Nom: </b>{candidat.lastname}<br/>
                                            <b>Téléphone: </b>{candidat.mobile}<br/>
                                        </p>
                                    </div>
            <br/>
            {errorMessage.length>0 && <Alert type='error' message={errorMessage} showIcon/>}
            <Form layout='vertical' onFinish={onFinish}>
                <br/>
                <Form.Item name='hcright'>
                    <InputNumber addonAfter='CA Droit'/>    
                </Form.Item>
                <Form.Item name='hcleft'> 
                    <InputNumber addonAfter='CA Gauche'/>    
                </Form.Item>
                <Form.Item>
                    <Button type='primary' loading={isFormProcessing} htmlType='submit'><b>SAUVEGARDER</b></Button>
                </Form.Item>
            </Form>    
        </>
    );
}
export default AudioForm;  