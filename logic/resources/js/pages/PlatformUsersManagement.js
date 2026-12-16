import React, {useState, useEffect} from "react";
import { Container, Row, Col, Table} from "react-bootstrap";
import {Divider, Skeleton, Button, Modal, Space, Spin, Alert, message, Tabs, notification} from 'antd';
import Common from "../components/includes/Common"; 
import NewUserForm from "../components/forms/NewUserForm";
import {TrashFill, PencilFill, Plug, PeopleFill, PersonPlusFill , EyeSlashFill, EyeFill, ExclamationCircleFill } from 'react-bootstrap-icons';
import EditUser from "../components/forms/EditUser";

const {confirm} = Modal;

const PlatformUsersManagement = () => {
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [users, setUsers] = useState([]);
    const [isNewUserCreated, setIsNewUserCreated] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [showEdit, setShowEdit] = useState(false);
    const [isDataUpdated, setIsDataUpdated] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false); 
    const [operationSuccessMessage, setOperationSuccessMessage] = useState('');
    const [operationErroMessage, setOperationErrorMessage] = useState(''); 


    const handleDelete = (u) => {
        setSelectedUser(u); 
        confirm({
            title: 'Confirmez-vous ?',
            icon: <ExclamationCircleFill />,  
            content: 'La supression de '+ u.firstname +'?',
            onOk() {
                setIsProcessing(true);
              axios.post(Common.baseApiUrl+'deleteuser/'+u.id.toString()+'/'+Common.currentUser.id)
                .then(response => {
                    setIsProcessing(false); 
                    if(response.data.status == 200){ 
                        setOperationSuccessMessage(response.data.message);  
                        setIsDataUpdated(true); 
                    }else{ 
                        setOperationErrorMessage(response.data.message);    
                    } 
                }).catch(error => {   
                    setIsProcessing(false); 
                    setOperationErrorMessage(response.data.message); 
                }).then(() => {
                    setIsDataUpdated(false);
                });  
            },
            onCancel() {
              console.log('Cancel');  
            },
          });
    }
    const handleEdit = (u) => {
        setSelectedUser(u);
        setShowEdit(true);
    }
    const handleSwitch = (u) => {
        let action = u.status == 1 ? 'Bloquage' : 'Débloquage';
        Modal.confirm({
            title: 'Confirmation ',
            content: action+ ' de '+ u.firstname + ' '+u.lastname,
            onOk() {
                axios.post(Common.baseApiUrl+'witchuserstatus', {current: u.status, aid: Common.currentUser.id, uid: u.id})
                    .then(response => { 
                        if(response.data.status == 200){ 
                            setIsDataUpdated(true);  
                            message.success({   
                                content: response.data.message,  
                                delay: 4,    
                            });  
                        }else{ 
                            message.error({   
                                content: response.data.message,
                                delay: 4,   
                            }); 
                        } 
                    }).catch(error =>{ 
                        message.error({
                            content: 'Une erreur est survenue',
                            delay: 4,  
                        }); 
                    });
            },
        })
    } 
    useEffect(() => {
        setIsNewUserCreated(false); 
        setIsDataUpdated(false);
        axios.get(Common.baseApiUrl+'getplatformusers/'+Common.currentUser.id)
            .then(response => {   
                setIsDataLoading(false); 
                setUsers(response.data.users);
            }).catch(error => {
                setIsDataLoading(false);   
            })
    }, [isNewUserCreated, isDataUpdated]);  
    return(
        <>
            <Container>
                <Row>  
                    <Col lg={9} md={10}>
                    <Tabs animated={true} defaultActiveKey={1}>
                            <Tabs.TabPane tab={<b><PeopleFill size={30}/>UTILISATEURS</b>} key={1}>
                                <div className="white-bg cool-radius">
                                <Space direction='horizontal'> 
                                    {isProcessing && <Spin/>}
                                </Space> 
                                {operationSuccessMessage.length!=0 && <Alert type='success' message={operationSuccessMessage} showIcon/>}
                                {operationErroMessage.length!=0 && <Alert type='error' message={operationErroMessage} showIcon/>}
                                <Divider/>
                                {isDataLoading ?
                                <Skeleton active={true}/>  
                                :
                                <>
                                    <Table responsive> 
                                        <thead>   
                                            <tr>
                                                <th>Login</th>
                                                <th>Prénom</th> 
                                                <th>Nom</th>
                                                <th>Role</th>
                                                <th></th>
                                                <th></th> 
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.map(u => 
                                                <tr key={u.id}>
                                                    <td>{u.mobile.slice(3)}</td>
                                                    <td>{u.firstname}</td>
                                                    <td>{u.lastname}</td>
                                                    <td> 
                                                        {u.role==1 && 'Accueil'}
                                                        {u.role==2 && 'Loboratoire (saisie)'}   
                                                        {u.role==21 && 'Loboratoire (validation)'}    
                                                        {u.role==3 && 'Medecine (Saisie)'} 
                                                        {u.role==31 && 'Medecine (Validation)'} 
                                                        {u.role==4 && 'Visio Test'}
                                                        {u.role==5 && 'Audio Test'} 
                                                        {u.role==6 && 'Exploration'} 
                                                        {u.role==61 && 'ECG'} 
                                                        {u.role==7 && 'Partenaire'} 
                                                        {u.role==8 && 'Radiographie'} 
                                                        {u.role==10 && 'Sécrétaire Médical'} 
                                                        {u.role==11 && 'Saisie vaccins'} 
                                                        {u.role==102 && 'Comptabilité'} 
                                                        {u.role==101 && 'Administrateur'} 
                                                        {u.role==901 && 'Administrateur'}  
                                                    </td>  
                                                    <td> <Button type="default" onClick={() => {handleSwitch(u)}}>{u.status == 1 ? <EyeFill size={22}/> : <EyeSlashFill size={22}/>}</Button></td>   
                                                    <td><Button type="default" onClick={() => {handleDelete(u)}}><TrashFill size={22}/></Button></td> 
                                                    <td><Button type="default" onClick={() => {handleEdit(u)}}><PencilFill size={22}/></Button></td> 
                                                </tr> 
                                                )} 
                                        </tbody>
                                    </Table>
                                </>    
                            }
                                </div>
                            </Tabs.TabPane>
                            <Tabs.TabPane tab={<b><PersonPlusFill size={30}/> AJOUTER UN UTILISATEUR</b>} key={3}>
                                <div className="cool-radius white-bg">
                                    <NewUserForm handleUpdate={()=> {setIsNewUserCreated(true)}}/>
                                </div> 
                            </Tabs.TabPane> 
                        </Tabs>
                    </Col>
                </Row> 
            </Container>
            {
                <Modal
                    title={<b>MODIFIER UTILISATEUR</b>}
                    width="80%"
                    open={showEdit}
                    onCancel={() => {setShowEdit(false)}}
                    destroyOnClose
                    footer={null}>
                        <EditUser user={selectedUser} handleUpdate={() => {setShowEdit(false); setIsDataUpdated(true); notification.success({message: "Ok!", description: "Informations sauvegardées"})}}/>
                    </Modal>
            } 
        </>
    )
}
export default PlatformUsersManagement;     