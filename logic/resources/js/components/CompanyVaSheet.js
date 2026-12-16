import React, {useState, useEffect, useRef, forwardRef} from "react";
import {Container, Row, Col, Table} from "react-bootstrap";
import ReactToPrint, { PrintContextConsumer} from 'react-to-print';  
import {Button, Card, Skeleton, notification, Drawer, Image,  Row as ARow, Col as ACol,} from "antd"; 
import Common from "../components/includes/Common";
import {BoxArrowInLeft} from "react-bootstrap-icons";
import Moment from "react-moment";
import moment from "moment";

const CompanyVaSheet = forwardRef(({company}, ref) => {  
    const [candidates, setCandidates] = useState([]);
    const [estimatedCount, setEstimatedCount] = useState(0);
    const [dataLoading, setDataLoading] = useState(false);
    const [count, setCount] = useState([]);

    useEffect(() => {
        setDataLoading(true);
        axios.get(Common.baseApiUrl+"getcompanyvalist/"+Common.currentUser.id+"/"+company.id)
            .then(response => {
                if(response.data.status == 200) {
                    setCandidates(response.data.customers);
                    setEstimatedCount(response.data.count);
                }else{
                    notification.error({
                        message: "Erreur!",
                        description: response.data.message
                    })
                }
            }).catch(error => {
                notification.error({
                    message: "Erreur!",
                    description: "Une erreur est survenue "+error.toString()
                })
            }).finally(() => {
                setDataLoading(false);
            }) 
    },[])
    return( 
        <div id="printable" ref={ref}> 
            <Container>
                <br/>
                <Row>
                    <Col>
                        {dataLoading ? 
                        <> 
                            <Skeleton active={true}/>
                        </>
                        :
                        <>
                            <ARow>  
                                <ACol span={5}>
                                    <Image src="/drawables/mvl.png" width="190px" preview={false}/>
                                </ACol>
                                <ACol span={16} offset={3}> 
                                    <div style={{padding: "8px", borderRadius: "7px", color: "#EEE", background: "#A9675C", clear: "both"}}>
                                        <h2><b>RAPPELS DE VISITES ANNUELLES</b></h2>  
                                        <span>SOCIETE : {company.label}</span>  
                                        <div>Date : <Moment format="DD/MM/YYYY"/></div>
                                    </div>       
                                </ACol>
                            </ARow>
                            <br/><br/> 
                            <Table responsive bordered striped>
                                <thead>
                                    <tr>
                                        <th>

                                        </th>
                                        <th>
                                            NOM
                                        </th>
                                        <th>
                                            NUM. DOSSIER
                                        </th>
                                        <th>
                                            TELEPHONE
                                        </th>
                                        <th>
                                            POSTE
                                        </th>
                                        <th>
                                            DATE DERNIERE VISIT.
                                        </th>
                                        <th>
                                            DATE PROCHAINE VISIT.
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {candidates.map((c, index) => 
                                        <tr key={c.id}> 
                                            <td>
                                                {index+1}
                                            </td>
                                            <td>
                                                {c.name}
                                            </td>    
                                            <td>
                                                {c.candidate_code}
                                            </td>
                                            <td>
                                                {c.mobile_first}
                                            </td>
                                            <td>
                                                {c.job}
                                            </td>
                                            <td>
                                                <Moment date={c.created_at} format="DD/MM/YYYY"/>
                                            </td>
                                            <td style={{color: "#B83636"}}>
                                                <Moment date={moment(c.created_at).add(360, "days")} format="DD/MM/YYYY"/>
                                            </td>
                                        </tr> 
                                    )}
                                </tbody>
                            </Table>
                        </>    
                    }
                    </Col>
                </Row>
            </Container>
        </div>
    );
})
export default CompanyVaSheet;