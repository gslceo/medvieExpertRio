import React, {useState, useEffect, useRef} from "react";
import {Container, Row, Col, Table} from "react-bootstrap";
import ReactToPrint, { PrintContextConsumer} from 'react-to-print';  
import {Button, Card, Skeleton, notification, Drawer} from "antd"; 
import Common from "../components/includes/Common";
import {BoxArrowInLeft, PrinterFill} from "react-bootstrap-icons";
import CompanyVaSheet from "../components/CompanyVaSheet";

const VaPlanning = () => {  
    const [companyList, setCompanyList] = useState([]);
    const [estimatedCount, setEstimatedCount] = useState(0);
    const [showList, setShowList] = useState(false);
    const [companiesLoading, setCompaniesLoading] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState(null);

    const ref = useRef();

    useEffect(() => {
        setCompaniesLoading(true);
        axios.get(Common.baseApiUrl+"getplanningcompanies/"+Common.currentUser.id)
            .then(response => {
                if(response.data.status == 200) {
                    setCompanyList(response.data.companies);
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
                setCompaniesLoading(false);
            })
    },[])
    return(
        <>
            <Container>
                <Row>
                    <Col>
                        <div style={{color: "#EEE", padding: "8px 18px", background: "#1F6957", borderRadius: "4px"}}>
                            Nombre de candidats potentiels pour une visite annuelle {estimatedCount.toLocaleString("Fr")}
                        </div>
                    </Col>
                </Row>
                <br/>
                <Row>
                    <Col>
                        {companiesLoading ?
                        <>
                            <Skeleton active={true}/>
                        </>
                        :
                        <>
                            <Table responsive bordered striped>
                                <thead>
                                    <tr>
                                        <th>
                                            SOCIETE
                                        </th>
                                        <th>
                                            E-mail
                                        </th>
                                        <th>
                                            Nombre de candidats
                                        </th>
                                        <th>

                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {companyList.map(c => 
                                        <tr key={c.id}>
                                            <td>
                                                {c.label}
                                            </td>    
                                            <td>
                                                {c.email}
                                            </td>
                                            <td>
                                                {c.customers_count.toLocaleString("Fr")}
                                            </td>
                                            <td>
                                                <Button onClick={() => {setSelectedCompany(c) ; setShowList(true)}} type="link">
                                                    <b>
                                                        <BoxArrowInLeft size={32}/> 
                                                    </b> 
                                                </Button>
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
            {selectedCompany &&
                <Drawer
                    title={<b>Liste de candidats pour - {selectedCompany.short_name}</b>}
                    width="85%"
                    open={showList}
                    onClose={() => {setShowList(false)}}
                    destroyOnClose
                    headerStyle={{background: "#F7F2F2"}}
                    extra={[
                        <ReactToPrint content={() => ref.current}> 
                        <PrintContextConsumer> 
                            {({ handlePrint }) => (  
                                <Button type="primary" onClick={handlePrint}><b><PrinterFill size={18}/> IMPRIMER</b></Button>
                                )} 
                            </PrintContextConsumer>  
                        </ReactToPrint>,
                    ]}
                    >
                        <CompanyVaSheet ref={ref} company={selectedCompany}/>
                    </Drawer>
            }
        </>
    );
}
export default VaPlanning;