import React, {useState, useEffect} from "react";
import {Form, Button, Input, Alert, Divider} from "antd";
import {UnlockFill} from "react-bootstrap-icons";
import axios from 'axios';
import {Spinner} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';
import Common from "../includes/Common";

const UserLogin = ()=>{
    const navigate = useNavigate();
    const [formLoading, setFormLoading] = useState(false);
    const [isFormError, setIsFormError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [user, setUser] = useState(null);
    const onFinish = (values) => {
        setFormLoading(true); 
        setIsFormError(false) 
        const formData = new FormData();
        formData.append('mobile',values.mobile); 
        formData.append('password', values.password);
        axios.post(Common.baseApiUrl+'login', formData) 
        .then(response => { 
            setFormLoading(false);  
            if(response.data.status==200) {   
                setUser(response.data.user);
                setUserData(response.data.user); 
                if(response.data.user.role == 1 || response.data.user.role == 10) 
                    navigate('/home/cashier'); 
                if(response.data.user.role == 2 || response.data.user.role == 21)   
                    navigate('/home/laboratoire');   
                if(response.data.user.role == 3 || response.data.user.role == 31)  
                    navigate('/home/consultations'); 
                if(response.data.user.role == 4 )
                    navigate('/home/visio');  
                if(response.data.user.role == 5 || response.data.user.role == 6)
                    navigate('/home/audio');   
                if(response.data.user.role == 61)
                    navigate('/home/ecg');   
                if(response.data.user.role == 101 || response.data.user.role == 901)
                    navigate('/home/dashboard');    
                if(response.data.user.role == 7)  
                    navigate('/home/hrview');   
                if(response.data.user.role == 8)   
                    navigate('/home/imagerie');    
                if(response.data.user.role == 102)  
                    navigate('/home/facturation');    
                    //window.location.reload();    
            }else{  
                setErrorMessage(response.data.message); 
                setIsFormError(true);      
            }
        }).catch(error => {
            setErrorMessage("Une erreur est survenue");
        }).finally(() => { 
            setFormLoading(false);
        })
      };
      const setUserData = (u) => {  
            localStorage.clear();     
            localStorage.setItem('userData',JSON.stringify(u));     
            localStorage.setItem('isOn', true);
            return;
      }
      const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo); 
      };
    return(
        <>
            <div style={{ fontSize: '17px', padding: '10px 0px'}}>
                <UnlockFill /><b>MedvieExpert</b>, veuillez entrer vos identifiants pour acceder à votre compte
            </div>  
            <Divider/>
            <Form 
            name="ulogin"
            size="large"
            layout='vertical'
            initialValues={{ 
                remember: true,
            }} 
            requiredMark={false}
            onFinish={onFinish} 
            onFinishFailed={onFinishFailed} 
            autoComplete="off" 
            >  
                    <Form.Item
                        label="Numéro mobile"
                        name="mobile"
                        rules={[ 
                        {
                            required: true,  
                            message: 'Veuillez entrer un numéro de téléphone',
                        },
                        ]} 
                    >
                        <Input placeholder="Entrez votre identifiant ici"/>
                    </Form.Item>
                    <Form.Item
                        label="Mot de passe" 
                        name="password"
                        rules={[
                        {
                            required: true,
                            message: 'Le mot de passe est obligatoire !',
                        },
                        ]} 
                    >
                        <Input.Password placeholder="Entrer votre mot de passe" />
                    </Form.Item>
                    {(isFormError)? <Alert style={{ marging: '5px 0px', fontSize: '14px'}} message={errorMessage} type="error" showIcon /> : <span/>}
                    <br/> 
                    <Form.Item>
                        <Button loading={formLoading} type="primary" size='large' htmlType="submit"><b>SE CONNECTER</b></Button>
                    </Form.Item>            
            </Form>
        </>
    );
}
export default UserLogin;