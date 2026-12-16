import React, {useState, useEffect} from "react";
import {useParams} from "react-router-dom";
import {message, Skeleton, Descriptions, QRCode, Result} from "antd";
import {Container, Row, Col} from "react-bootstrap";
import {CheckCircleFill, XCircleFill, HourglassSplit, QuestionCircleFill} from "react-bootstrap-icons"; 
import Common from '../components/includes/Common'; 

const CheckResult = () => {
    const {id} = useParams();
    const [isSearchDataLoading, setIsSearchDataLoading] = useState(true);
    const [customer, setCustomer] = useState(null); 

    useEffect(() => {
        axios.get(Common.baseApiUrl+'getcustomerresult/'+id)       
            .then(response => {   
                if(response.data.status==200)   
                    setCustomer(response.data.customer);  
            }).catch(error => {  
                message.error({content: "Une erreur est survenue", delay: 4});      
            }).finally(() => {
                setIsSearchDataLoading(false);
            }); 
    },[]);
    return(
        <>
            {isSearchDataLoading ? <>
                        <Container>
                            <Row>
                                <Col>
                                    <img src='drawables/mvc.jpeg' style={{width: '100px'}}/>
                                    <br/>
                                    <Skeleton active={true}/>
                                </Col>  
                            </Row>
                        </Container> 
                        </> :
            <>
                <div style={{background: "#198794", padding: "25px 0px"}}>   
                    <Container>
                        <Row>
                            <Col lg={1} md={1} sm={2} xs={3}>
                                <div style={{textAlign: "center"}}>
                                    <img src='drawables/mvlt.png' style={{width: '100%'}}/>  
                                </div>
                            </Col>
                            <Col>
                                <h5 style={{color: "#FFFFFF", textTransform: "uppercase"}}>Authentification des certificats d'aptitude</h5>
                            </Col> 
                        </Row>
                    </Container>
                </div> 
                <br/><br/>
                <Container>
                    <Row>  
                        <Col>
                            {isSearchDataLoading==false && customer == null && 
                                <div style={{textAlign: "center"}}>
                                    <QuestionCircleFill size={85} style={{color: "#AFA09D"}}/>
                                    <br/><br/>
                                    <h3>Informations introuvables !</h3> 
                                </div> 
                            }
                            {customer && 
                                <div style={{textAlign: "center"}}>  
                                    <br/><br/>   
                                    {customer!=null &&  
                                        <Descriptions bordered column={1}> 
                                            <Descriptions.Item label={<b>Nº </b>}>{customer.candidate_code}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Nom </b>}>{customer.name}</Descriptions.Item>
                                        </Descriptions>   
                                    }
                                    <br/>
                                    {(customer.conclusion.conclusion == 1 || customer.conclusion.conclusion == 8) &&
                                        <>
                                            <Result
                                                status="success"
                                                title={<b>Apte au poste de travail occupé</b>}
                                                subTitle={customer.conclusion.comment}
                                            />
                                        </>
                                    }
                                    {(customer.conclusion.conclusion == 4 || customer.conclusion.conclusion == 12 || customer.conclusion.conclusion == 13 || customer.conclusion.conclusion == 14 ||customer.conclusion.conclusion == 5 || customer.conclusion.conclusion == 6) &&
                                        <Result
                                            status="error"
                                            title={
                                                <>
                                                    {(customer.conclusion.conclusion == 4 || customer.conclusion.conclusion == 12) && <b>Inapte temporaire au poste de travail occupé</b>}
                                                    {(customer.conclusion.conclusion == 5 || customer.conclusion.conclusion == 13) && <b>Inapte définitif au poste de travail occupé avec reclassement</b>}
                                                    {(customer.conclusion.conclusion == 6 || customer.conclusion.conclusion == 14) && <b>Inapte définitif</b>}
                                                </>
                                            }
                                            subTitle={customer.conclusion.comment}
                                        />
                                    }
                                    {(customer.conclusion.conclusion == 2 || customer.conclusion.conclusion == 9 || customer.conclusion.conclusion == 10 || customer.conclusion.conclusion == 11 ||customer.conclusion.conclusion == 3 || customer.conclusion.conclusion == 7) &&
                                        <Result
                                            status="info"
                                            title={ 
                                                <>
                                                    {(customer.conclusion.conclusion == 2 || customer.conclusion.conclusion == 9) && <b>Apte au poste de travail occupé aménagement</b>}
                                                    {(customer.conclusion.conclusion == 3 || customer.conclusion.conclusion == 10) && <b>Apte au poste de travail occupé avec restriction</b>}
                                                    {(customer.conclusion.conclusion == 7 || customer.conclusion.conclusion == 11) && <b>Apte au poste occupé sous reserve d'une consultation</b>}
                                                </>
                                            }
                                            subTitle={customer.conclusion.comment} 
                                        />
                                    }
                                </div> 
                            }
                            {/*{customer && customer.status == 1 && 
                                <div style={{textAlign: "center"}}>
                                    <CheckCircleFill size={85} style={{color: "#3B944E"}}/>
                                    <br/><br/>
                                    {customer!=null &&
                                        <Descriptions column={1}>
                                            <Descriptions.Item label={<b>RNC </b>}>{customer.rnc}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Nom </b>}>{customer.lastname}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Prénom </b>}>{customer.firstname}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Groupe</b>}>{ customer.laboresult=!null ? customer.laboresult.group+ ''+customer.laboresult.rhesus : '--'}</Descriptions.Item>
                                        </Descriptions>   
                                    }
                                </div>
                            } */} 
                            <div> 
                            </div>
                        </Col>
                    </Row>
                </Container>
            </>
            }
        </>
    );
}
export default CheckResult;