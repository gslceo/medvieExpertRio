import React, {useState, useEffect} from "react";
import {message, Button, Divider, Skeleton, Drawer, Tabs} from 'antd'; 
import {Table, Container, Row, Col} from 'react-bootstrap'; 
import Common from "../components/includes/Common";
import MedForm from "../components/forms/MedForm";

const {TabPane} = Tabs; 

const ProcessMedecine = () => {
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [customers, setCustomers] = useState(null);
    const [isProcessDrawerVisible, setIsProcessDrawerVisible] = useState(false); 
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [dataUpdated, setDataUpdated] = useState(false);

    const handleMedProcess = (c) => {   
        setSelectedCustomer(c); 
        setIsProcessDrawerVisible(true);
    }
    const hpHandler = () => {
        setIsProcessDrawerVisible(false);
        setDataUpdated(true);  
        message.success({
            content: 'Questionnaire médical rempli avec succès',
            delay: 4,
        });
    }
        useEffect(() => {
            setIsDataLoading(true);
            setDataUpdated(false);
            axios.get(Common.baseApiUrl+'getcurrentdaysampled/'+Common.currentUser.id).
                then(response => { 
                    if(response.data.status == 200){
                        setCustomers(response.data.customers);   
                    }else{
                        message.error({
                            content: "Erreur l'ors du chargement des données",
                            delay: 4, 
                        });
                    } 
                }).catch(error => { 
 
                }).finally(() => { 
                    setIsDataLoading(false); 
                });   
    },[dataUpdated])
    useEffect(() => {  
        setInterval(() => {  
            setDataUpdated(true);    
        }, 30000); 
    },[]); 
    return( 
        <>
            <Drawer
                title="FORMULAIRE"
                open={isProcessDrawerVisible} 
                onClose={() => {setIsProcessDrawerVisible(false)}} 
                destroyOnClose={true}
                width='90%'>   
                    <MedForm handler={hpHandler} candidat={selectedCustomer}/>      
                </Drawer>     
            <Container> 
                <Row>  
                    <Col lg={9} md={10} sm={11}>
                        <div className="white-bg cool-radius"> 

                            <Tabs defaultActiveKey={1}>
                                <TabPane tab='EN ATTENTE' key={1}>
                                    {customers && 
                                        <Table bordered responsive>
                                            <thead>
                                                <tr>
                                                    <th>Date</th>
                                                    <th>RNC</th>
                                                    <th>Prénom</th> 
                                                    <th>Nom</th>
                                                    <th>Téléphone</th>
                                                    <th></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                            {customers.filter(cu => cu.medecineresult_id==null).map(c =>    
                                                <tr key={'q'+c.id.toString()}>      
                                                    <td>{new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric',})}</td>
                                                    <td>{c.rnc}</td>
                                                    <td>{c.firstname}</td>    
                                                    <td>{c.lastname}</td>   
                                                    <td>{c.mobile}</td>  
                                                    <td><Button type='primary' onClick={() => {handleMedProcess(c)}}>Saisir</Button></td> 
                                                </tr>    
                                            )} 
                                            </tbody>    
                                        </Table>
                                    }   
                                    {isDataLoading && <Skeleton active={true}/>}  
                                </TabPane>
                                <TabPane tab='TRAITES' key={2}>
                                        {customers && 
                                        <Table bordered responsive>
                                            <thead>
                                                <tr>
                                                    <th>Date</th>
                                                    <th>RNC</th>
                                                    <th>Prénom</th> 
                                                    <th>Nom</th> 
                                                    <th>Téléphone</th> 
                                                    <th></th>    
                                                </tr>
                                            </thead>
                                            <tbody>
                                            {customers.filter(cu => cu.medecineresult_id!=null).map(c => 
                                                <tr key={'q'+c.id.toString()}>   
                                                    <td>{new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric',})}</td>
                                                    <td>{c.rnc}</td> 
                                                    <td>{c.firstname}</td>   
                                                    <td>{c.lastname}</td> 
                                                    <td>{c.mobile}</td>   
                                                    <td><Button type='primary' onClick={() => {handleMedProcess(c)}}>Modifier</Button></td>
                                                </tr>     
                                            )} 
                                            </tbody>    
                                        </Table> 
                                    }   
                                    {isDataLoading && <Skeleton active={true}/>} 
                                </TabPane>
                                <TabPane tab='RECHERCHE' key={3}>
                                     
                                </TabPane>
                            </Tabs>
                        </div>   
                    </Col>
                    <Col lg={3} md={2}>    
                        <img src="drawables/mcheck2.png" style={{width: '95%'}}/>        
                    </Col>         
                </Row>   
            </Container>   
        </>
    );
}
export default ProcessMedecine;