import React, {useState, useEffect} from "react";
import Common from '../components/includes/Common';
import {Container, Col, Row, ControlLabel} from 'react-bootstrap';
import {message, Skeleton, Descriptions} from 'antd';
import ChangePassword from "../components/forms/ChangePassword";
import {PersonCircle} from 'react-bootstrap-icons';

const AccountConfig = () => {

    const [user, setUser] = useState(null);
    const [isDataLoading, setIsDataLoading] = useState(false);

    useEffect(() => {
        setIsDataLoading(true);
        axios.get(Common.baseApiUrl+'getuser/'+Common.currentUser.id+'/'+Common.currentUser.id)
            .then(response => {
                if(response.data.status == 200){ 
                    setUser(response.data.user);
                }else{
                    message.error({
                        content: response.data.message,
                        duration: 3,
                    })
                }
            }).catch(error => {
                message.error({
                    content: 'Une erreur est survenuee',
                    duration: 3,
                })
            }).finally(() => {
                setIsDataLoading(false);
            });
    },[]);
    return (
        <>
            <Container>
                <Row>
                    <Col lg={4} md={5}>
                        <div className="cool-radius" style={{background: '#FCB31C'}}>
                             {user!=null && 
                                <Container>
                                    <Row> 
                                        <Col lg={4} md={4} sm={3} xs={3}>
                                            <PersonCircle size={55}/>
                                        </Col>
                                        <Col lg={8} md={8} sm={9} xs={9}>
                                            <Descriptions title='Info Utilisateur' column={1}> 
                                                <Descriptions.Item label='Login'>{user.mobile.slice(3)}</Descriptions.Item>
                                                <Descriptions.Item label='Pénom'>{user.firstname}</Descriptions.Item>
                                                <Descriptions.Item label='Nom'>{user.lastname}</Descriptions.Item>  
                                            </Descriptions>  
                                        </Col>
                                    </Row> 
                                </Container>  
                             }
                             {isDataLoading && <Skeleton active={true}/>} 
                        </div>
                    </Col>
                    <Col lg={6} md={7}> 
                        <div className="white-bg">
                            <ChangePassword user={user}/> 
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    );
}
export default AccountConfig;