import React, {useState, useEffect} from "react";
import Common from "../components/includes/Common";
import {Skeleton,  Button, Spin, Modal, Alert} from 'antd';
import {Container, Row, Col, Table} from  'react-bootstrap';
import {PencilFill, Eyedropper, EyeFill, HeartPulseFill, XCircleFill, CheckCircleFill} from 'react-bootstrap-icons';
import LaboForm from "../components/forms/LaboForm";

const ProcessCustomers = () => {
    const [customers, setCustomers] = useState(null);
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [processModalVisible, setProcessModalVisible] = useState(false);
    const [processModalSpinVisible, setProcessModalSpinVisible] = useState(false);
    const [dataUpdated, setDataUpdated] = useState(false);

    const [laboFormVisible, setLaboFormVisible] = useState(false);
    const [medFormVisible, setMedFormVisible] = useState(false);
    const [optaFOrmVisible, setOptaFormVisible] = useState(false); 

    const [errorMessage, setErrorMessage] = useState('');

    const [selectedCustomer, setSelectedCustomer] = useState(null); 

    const handleProcess = (customer) => { 
        setSelectedCustomer(customer);
        setProcessModalSpinVisible(true);
        setProcessModalVisible(true);
        setLaboFormVisible(false);
        setMedFormVisible(false);
        setOptaFormVisible(false);   
        setErrorMessage(''); 

        axios.post(Common.baseApiUrl+'authenticateuser', {id : Common.currentUser.id})  
            .then(response => {     
                setProcessModalSpinVisible(false);  
                if(response.data.authenticated == true){     
                    localStorage.setItem('userData', JSON.stringify(response.data.user));  
                    if(response.data.user.role == 2 || response.data.user.role == 9) { //LABO USER  
                        setLaboFormVisible(true);  
                        console.log('Labo');  
                    }
                    if(response.data.user.role == 3) { //MED USER  
                        setMedFormVisible(true);       
                        console.log('Med'); 
                    }  
                    if(response.data.user.role == 4) { //OPTA USER 
                        setOptaFormVisible(true);    
                        console.log('Opt'); 
                    } 
                    if(response.data.user.role!=2 &&  response.data.user.role!=3 && response.data.user.role!=4 && response.data.user.role!=5 && response.data.user.role!=10){
                        setErrorMessage("Vous n'avez pas accès à cette fonctionnalité") ;
                        console.log('no role');
                    }
                }else{
                    console.log('user not connected');  
                    navigate('/');   
                } 
            }).catch(error => {
                setProcessModalSpinVisible(false);
            });
    }
    useEffect(()=> {
        
        axios.all([
            axios.get(Common.baseApiUrl+'getcurrentdayqueue/'+Common.currentUser.id),
            axios.get(Common.baseApiUrl+'getcurrentdaysampled/'+Common.currentUser.id), 
    ]) 
            .then(response => { 
                setIsDataLoading(false);
                if(response.data.status == 200){
                    setCustomers(response.data.customers);
                }
            }).catch(error => {
                setIsDataLoading(false);
            });
    }, [dataUpdated]);
    return (
        <>
            <Container>
                <Row>
                    <Col lg={9} md={9} sm={10}>
                        <Modal
                            title="Procédure de traitement candidat"
                            open={processModalVisible}
                            onCancel={() => {setProcessModalVisible(false)}} 
                            destroyOnClose={true}
                            footer={null}
                            cancelText="Annuler">
                                {selectedCustomer!=null && 
                                    <div style={{background: '#FCB917', padding: '10px', borderRadius: '0px 10px 10px 10px'}}>
                                        <h5>RNC : {selectedCustomer.rnc}</h5>
                                        <p>
                                            <b>Prénom : </b>{selectedCustomer.firstname}<br/>
                                            <b>Nom : </b>{selectedCustomer.lastname}<br/>
                                            <b>Tel : </b>{selectedCustomer.mobile}<br/>
                                        </p>
                                    </div>
                                }
                                {processModalSpinVisible && <div style={{margin: '0px auto', padding: '20px'}}><Spin/></div>}
                                {errorMessage.length!=0 && <Alert type="error" message={errorMessage} showIcon/>}
                                {laboFormVisible && <LaboForm handler={()=> {setDataUpdated(true)}} customer={selectedCustomer}/>}   
                            </Modal> 
                        <div className="white-bg cool-radius">
                            {customers &&
                                <Table bordered>
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>RNC</th>
                                            <th>Prénom</th> 
                                            <th>Nom</th>
                                            <th>Téléphone</th>
                                            <th><Eyedropper size={22}/></th>
                                            <th><HeartPulseFill size={22}/></th>  
                                            <th><EyeFill size={22}/></th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                    {customers.map(c =>
                                        <tr key={c.id}>  
                                            <td>{new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric',})}</td>
                                            <td>{c.rnc}</td>
                                            <td>{c.firstname}</td>
                                            <td>{c.lastname}</td> 
                                            <td>{c.mobile}</td> 
                                            <td>
                                                {c.laboresult_id==null && <XCircleFill style={{color: '#EA696B'}} size={22}/>}
                                                {c.laboresult_id!=null && <CheckCircleFill style={{color: '#198794'}} size={22}/>}
                                            </td>
                                            <td>
                                                {c.medecineresult_id==null && <XCircleFill style={{color: '#EA696B'}} size={22}/>}
                                                {c.medecineresult_id!=null && <CheckCircleFill style={{color: '#198794'}} size={22}/>}
                                            </td>
                                            <td>
                                                {c.optaresult_id==null && <XCircleFill style={{color: '#EA696B'}} size={22}/>}
                                                {c.optaresult_id!=null && <CheckCircleFill style={{color: '#198794'}} size={22}/>}
                                            </td>
                                            <td><Button type='default' onClick={()=>{ handleProcess(c)}}><PencilFill size={22}/></Button></td>
                                        </tr>    
                                    )}
                                    </tbody>
                                </Table>
                            }
                            {isDataLoading && <Skeleton active={true}/>}
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    );
}
export default ProcessCustomers; 