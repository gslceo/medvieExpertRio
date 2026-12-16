import React, {useState, useEffect} from "react";
import Common from "../components/includes/Common";
import {Skeleton,  Button, Spin, Modal, Alert, Divider, Tabs, message, DatePicker, Form} from 'antd';
import {Container, Row, Col, Table} from  'react-bootstrap';
import {Eyedropper, BootstrapReboot, Clipboard2CheckFill, Search} from 'react-bootstrap-icons';
import LaboForm from "../components/forms/LaboForm";
import DisplayLabReport from "../components/DisplayLabReport";

const {TabPane} = Tabs;
const {confirm} = Modal; 
const {RangePicker} = DatePicker;

const ProcessLaboratory = () => { 
    const [queueCustomers, setQueueCustomers] = useState([]);
    const [sampledCustomers, setSampledCustomers] = useState([]);
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [processModalVisible, setProcessModalVisible] = useState(false);
    const [isLaboReportsModalVisible, setIsLaboReportsModalVisible] = useState(false);
    const [processModalSpinVisible, setProcessModalSpinVisible] = useState(false);
    const [dataUpdated, setDataUpdated] = useState(false);
    const [sampleid, setSampleid] = useState(null);

    const [searchCustomers, setSearchCustomers] = useState(null);
    const [selectedSearchCustomer, setSelectedSearchCustomer] = useState(null);

    const [isSampleProcessing, setIsSampleProcessing] = useState(false);
    const [laboFormVisible, setLaboFormVisible] = useState(false);

    const [errorMessage, setErrorMessage] = useState('');  

    const [selectedQueueCustomer, setSelectedQueueCustomer] = useState(null); 
    const [selectedSampledCustomer, setSelectedSampledCustomer] = useState(null); 
    const [timeFrame, setTimeFrame] = useState(null);
 
    const onTimeTravel = (values) => {
        setTimeFrame(values.range);
        setIsLaboReportsModalVisible(true);
    }

    const handleProcess = (customer) => { 
        setSelectedSampledCustomer(customer); 
        setProcessModalSpinVisible(true);
        setProcessModalVisible(true); 
        setLaboFormVisible(false);
        setErrorMessage(''); 

        axios.post(Common.baseApiUrl+'authenticateuser', {id : Common.currentUser.id})  
            .then(response => {     
                setProcessModalSpinVisible(false);  
                if(response.data.authenticated == true){     
                    localStorage.setItem('userData', JSON.stringify(response.data.user));  
                    if(response.data.user.role == 2 || response.data.user.role == 6 || response.data.user.role == 10) { //LABO USER  
                        setLaboFormVisible(true);    
                    }    
                    if(response.data.user.role!=2 && response.data.user.role!=6 && response.data.user.role!=10){ 
                        setErrorMessage("Vous n'avez pas accès à cette fonctionnalité") ;   
                    }  
                }else{
                    console.log('user not connected');   
                    navigate('/');   
                } 
            }).catch(error => {
                setProcessModalSpinVisible(false);
            });
    }
    const handleSample = (customer) => {
        setSelectedQueueCustomer(customer);
        setErrorMessage('');
        setIsDataLoading(true);
        return axios.post(Common.baseApiUrl+'setcustomersampled', {cid : customer.id.toString(), userid : Common.currentUser.id})  
            .then(response => {     
                 if(response.data.status == 200){  
                    setDataUpdated(true);
                    setSelectedSampledCustomer(response.data.customer);
                    message.success({
                        content: "Echantillon "+response.data.customer.laboresult.sampleid+ " crée !",
                        duration: 5, 
                    }); 
                 }else{  
                    message.error({
                        content: 'Une erreur est survenue',
                        duration: 3,
                    });
                 }
            }).catch(error => {  
                message.error({
                    content: 'Une erreur est survenue',  
                    duration: 3, 
                });
            }).finally(() => {    
                setIsDataLoading(false); 
            });  
    }
    const confirmSample = (customer) => { 
        axios.get(Common.baseApiUrl+'getnextsampleid/'+Common.currentUser.zone_id) 
            .then(response => {     
                if(response.data.status==200){           
                    setSampleid(response.data.sampleid);   
                    confirm({  
                        title: 'Confirmation',
                        //content: 'Confirmez-vous le prelevement de '+customer.firstname+' '+customer.lastname+' | N.Echantillon : '+response.data.sampleid,
                        content: <div><p>Confirmez-vous le prelevement de <b>{customer.firstname+' '+customer.lastname}</b> ? </p><h1>{'N.Echantillon : '+response.data.sampleid}</h1></div>,
                        cancelText: 'Annuler',    
                        width: 720,    
                        okText: 'Confirmer',       
                        onOk() {   
                            handleSample(customer);    
                        }, 
                    })
                }else{
                    message.error({ 
                        content: 'Une erreur est survenue', 
                        duration: 3,
                    }); 
                }
            }).catch(error => {

            }).finally(() => {

            });
    }
    const onFinishSearch = (values) => {

    }
    useEffect(()=> {
        setDataUpdated(false);  
        
        setQueueCustomers([]);  
        setSampledCustomers([]);

        axios.all([  
            axios.get(Common.baseApiUrl+'getcurrentdayqueue/'+Common.currentUser.id),
            axios.get(Common.baseApiUrl+'getcurrentdaysampled/'+Common.currentUser.id), 
        ]) 
            .then(response => { 
                setIsDataLoading(false);
                if(response[0].data.status == 200){
                    setQueueCustomers(response[0].data.customers);
                }
                if(response[1].data.status == 200){
                    setSampledCustomers(response[1].data.customers);
                }
            }).catch(error => {
                setIsDataLoading(false);
            }); 
    }, [dataUpdated]);
    useEffect(() => { 
        setInterval(() => { 
            setDataUpdated(true);
        }, 30000); 
    },[]);
    return (
        <>
            <Modal
                title='Rapport de Labo'  
                open={isLaboReportsModalVisible}
                onCancel={() => {setIsLaboReportsModalVisible(false)}}   
                destroyOnClose={true}  
                width='97%'
                footer={null}    
                cancelText='Annuler'>  
                    <DisplayLabReport timeFrame={timeFrame}/>    
            </Modal>       
            <Modal 
                title="Procédure de traitement candidat"
                open={processModalVisible}
                onCancel={() => {setProcessModalVisible(false)}} 
                destroyOnClose={true}
                footer={null}
                cancelText="Annuler">
                    {selectedSampledCustomer!=null &&  
                        <div style={{background: '#FCB917', padding: '10px', borderRadius: '0px 10px 10px 10px'}}>
                            <h5>RNC : {selectedSampledCustomer.rnc}</h5> 
                            <h3>Echantillon Numero: {selectedSampledCustomer.laboresult!=null && selectedSampledCustomer.laboresult.sampleid}</h3>
                            <p> 
                                <b>Prénom : </b>{selectedSampledCustomer.firstname}<br/> 
                                <b>Nom : </b>{selectedSampledCustomer.lastname}<br/>
                                <b>Tel : </b>{selectedSampledCustomer.mobile}<br/>
                            </p>
                        </div> 
                    }  
                    {processModalSpinVisible && <div style={{margin: '0px auto', padding: '20px'}}><Spin/></div>}
                    {errorMessage.length!=0 && <Alert type="error" message={errorMessage} showIcon/>}
                    {laboFormVisible && <LaboForm  handler={()=> {setDataUpdated(true), setProcessModalVisible(false)}} customer={selectedSampledCustomer}/>}   
            </Modal>  
            <Container>
                <Row>
                    <Col lg={9} md={9}>  
                        <div className="white-bg cool-radius"> 
                        <Tabs animated={true}>   
                            <TabPane tab={   
                                    <b><Eyedropper size={22}/>PRELEVEMENT</b> 
                                }  
                            key={1}>
                                <>
                                    <div className="white-bg cool-radius"> 
                                        <h5>EN ATTENTE DE PRELEVEMENT</h5>
                                        <Divider/>
                                        {queueCustomers &&
                                            <Table bordered responsive>
                                                <thead>
                                                    <tr> 
                                                        <th>Date</th>
                                                        <th>RNC</th>
                                                        <th>Prénom</th> 
                                                        <th>Nom</th>
                                                        <th>Téléphone</th>
                                                        <th><Eyedropper size={22}/></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                {queueCustomers.map(c =>
                                                    <tr key={c.id}>  
                                                        <td>{new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'})}</td>
                                                        <td>{c.rnc}</td> 
                                                        <td>{c.firstname}</td> 
                                                        <td>{c.lastname}</td>   
                                                        <td>{c.mobile}</td> 
                                                        <td><Button type='primary' onClick={() => {confirmSample(c)}}>Prelever</Button></td>
                                                    </tr>    
                                                )}
                                                </tbody>   
                                            </Table>
                                        }
                                        {isDataLoading && <Skeleton active={true}/>} 
                                    </div>
                                </>
                            </TabPane>
                            <TabPane tab={
                                    <b><BootstrapReboot size={22}/> ATTENTE RESULTATS</b>
                            }
                            key={2}>
                                <>
                                    <div className="white-bg cool-radius">
                                        <h5>EN ATTENTE DE RESULTATS</h5>
                                        <Divider/>
                                        {sampledCustomers &&
                                            <Table bordered responsive>
                                                <thead>
                                                    <tr>
                                                        <th>N.Echant.</th>
                                                        <th>Date</th>
                                                       <th>RNC</th>
                                                        <th>Prénom</th> 
                                                        <th>Nom</th>
                                                        <th>Téléphone</th>
                                                        <th><Eyedropper size={22}/> <b>G</b></th>
                                                        <th><Eyedropper size={22}/> <b>R</b></th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                {sampledCustomers.filter(cus => (cus.laboresult.group==null || cus.laboresult.rhesus==null)).map(c => 
                                                    <tr key={'q'+c.id.toString()}>   
                                                        <td>{c.laboresult.sampleid}</td>
                                                        <td>{new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'})}</td>
                                                        <td>{c.rnc}</td>
                                                        <td>{c.firstname}</td>  
                                                        <td>{c.lastname}</td> 
                                                        <td>{c.mobile}</td> 
                                                        <td>{c.laboresult.group!=null && c.laboresult.group}</td>
                                                        <td>
                                                            {(c.laboresult.rhesus!=null && c.laboresult.rhesus =='+') && <b>Positif</b> }
                                                            {(c.laboresult.rhesus!=null && c.laboresult.rhesus =='-') && <b>Négatif</b> }
                                                        </td>    
                                                        <td><Button type='primary' onClick={()=> {handleProcess(c)}}>Saisir</Button></td> 
                                                    </tr>    
                                                )}  
                                                </tbody> 
                                            </Table>
                                        }
                                        {isDataLoading && <Skeleton active={true}/>}
                                    </div> 
                                </>
                            </TabPane>
                            <TabPane tab={<b><Clipboard2CheckFill size={22}/> RESULTATS</b>} key={3}>
                                <>
                                    <div className="white-bg cool-radius">
                                        <h5>RESULTATS GROUPAGE</h5>
                                        <Divider/>
                                        {sampledCustomers &&
                                            <Table bordered responsive>
                                                <thead>
                                                    <tr>
                                                        <th>N.Echant.</th>
                                                        <th>Date</th>
                                                       <th>RNC</th> 
                                                        <th>Prénom</th> 
                                                        <th>Nom</th>
                                                        <th>Téléphone</th>
                                                        <th><Eyedropper size={22}/> <b>G</b></th>
                                                        <th><Eyedropper size={22}/> <b>R</b></th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                {sampledCustomers.filter(cus => (cus.laboresult.group!=null || cus.laboresult.rhesus!=null)).map(c => 
                                                    <tr key={'q'+c.id.toString()}>    
                                                        <td>{c.laboresult.sampleid}</td>
                                                        <td>{new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'})}</td>
                                                        <td>{c.rnc}</td> 
                                                        <td>{c.firstname}</td>  
                                                        <td>{c.lastname}</td> 
                                                        <td>{c.mobile}</td> 
                                                        <td>{c.laboresult.group!=null && c.laboresult.group}</td>
                                                        <td>
                                                            {(c.laboresult.rhesus!=null && c.laboresult.rhesus =='+') && <b>Positif</b> }
                                                            {(c.laboresult.rhesus!=null && c.laboresult.rhesus =='-') && <b>Négatif</b> }       
                                                        </td>      
                                                        <td><Button type='primary' onClick={()=> {handleProcess(c)}}>Saisir</Button></td> 
                                                    </tr>      
                                                )} 
                                                </tbody> 
                                            </Table>
                                        }
                                        {isDataLoading && <Skeleton active={true}/>}
                                    </div>   
                                </>
                            </TabPane>  
                            <TabPane tab={<b><Search size={22}/> RECHERCHE</b>} key={4}>
                                     
                            </TabPane> 
                        </Tabs>     
                        </div>
                    </Col> 
                    <Col lg={3} md={3}>      
                        <Form onFinish={onTimeTravel} layout='vertical'>
                               <Form.Item name='range' rules={[{required: true, message: 'Veuillez choisir une periode'}]}>   
                                    <RangePicker showTime={{ format: 'HH:mm' }}/>  
                                </Form.Item>                
                                <Form.Item> 
                                    <Button htmlType='submit' type='primary'>Chercher</Button>
                                </Form.Item>
                        </Form>
                        <br/>
                        <div className="cool-radius" style={{textAlign: 'center', background: '#FFDE08'}}>    
                              <h2>{queueCustomers.length.toLocaleString()}</h2>        
                              <span>En attente de prélèvement</span>   
                              <Divider/>  
                              <h2>{sampledCustomers.filter(c => (c.laboresult.group==null || c.laboresult.rhesus==null)).length.toLocaleString()}</h2>
                              <span>En attente de résultats</span>
                        </div>  
                        <br/> 
                    </Col>
                </Row>
            </Container>
        </>
    );
}
export default ProcessLaboratory; 