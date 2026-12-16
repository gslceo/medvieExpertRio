import React, {useState, useEffect} from "react";
import {message, Button, Divider, Skeleton, Drawer, Tabs} from 'antd'; 
import {Table, Container, Row, Col} from 'react-bootstrap'; 
import Common from "../components/includes/Common";  
import AudioForm from "../components/forms/AudioForm";

const {TabPane} = Tabs;
const ProcessAudio = () => { 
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
            content: 'Données audio rempli avec succès', 
            delay: 4,
        });
    }
        useEffect(() => {
            setIsDataLoading(true);
            setDataUpdated(false);
            axios.get(Common.baseApiUrl+'getaudioqueue/'+Common.currentUser.id).
                then(response => { 
                    if(response.data.status == 200){
                        setCustomers(response.data.customers);  
                    }else{ 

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
                title="AUDIO FORM"
                open={isProcessDrawerVisible}
                onClose={() => {setIsProcessDrawerVisible(false)}}  
                destroyOnClose={true}
                width='420'>      
                    <AudioForm handler={hpHandler} candidat={selectedCustomer}/>      
                </Drawer>     
            <Container> 
                <Row>  
                    <Col lg={9} md={10} sm={11}>
                        <div className="white-bg cool-radius"> 

                        <Tabs defaultActiveKey={1}>
                            <TabPane tab='EN ATTENTE' key={1}>
                            <h5>FILE D'ATTENTE AUDIO-TEST</h5>
                            <Divider/>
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
                                    {customers.filter(cu => cu.audioresult_id == null ).map(c =>  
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
                            <TabPane tab='TRAITE' key={2}>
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
                                    {customers.filter(cu => cu.audioresult_id != null ).map(c =>  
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
                        </Tabs>
                            
                        </div>   
                    </Col>
                    <Col lg={3} md={2}>     
                        <img src="drawables/aucheck.png" style={{width: '95%'}}/>        
                    </Col>         
                </Row>   
            </Container>  
        </>
    );
}
export default ProcessAudio;