import React, {useState, useEffect} from "react";
import {Container, Row, Col, Table} from "react-bootstrap";
import {Space, Button, Skeleton, message, Drawer, Dropdown, Modal, notification} from 'antd';
import { DownOutlined} from '@ant-design/icons';
import {UmbrellaFill, Building, PencilSquare, XSquareFill, MegaphoneFill, EnvelopeCheckFill} from 'react-bootstrap-icons';
import NewCompany from "../components/forms/NewCompany";
import NewInsurance from "../components/forms/NewInsurance";
import Common from "../components/includes/Common";
import EditCompany from "../components/forms/EditCompany";
import SendBroadcastSms from "../components/forms/SendBroadcastSms";

const Companies = () => {
    const [newCompanyVisible, setNewCompanyVisible] = useState(false);
    const [newInsuranceVisible, setNewInsuranceVisible] = useState(false);
    const [reportsDrawerVisible, setReportsDrawerVisible] = useState(false);
    const [icList, setIcList] = useState([]);  
    const [isDataLoading, setIsDataLoading] = useState(false); 
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [showEdit, setShowEdit] = useState(false);
    const [dataChanged, setDataChanged] = useState(false);
    const [showSendBroadcast, setShowSenBroadcast] = useState(false);

    useEffect(() => {
        setIsDataLoading(true);
        setDataChanged(false);
        axios.get(Common.baseApiUrl+'getcompanylist')
            .then(response => {
                if(response.data.status == 200) {
                    setIcList([]);
                    setIcList(response.data.companyList); 
                }
            }).catch(error => {
                message.error({ content: 'Une erreur est survenue', delay: 4});
            }).finally(() => {
                setIsDataLoading(false);
            }); 
    }, [dataChanged]);
    return (
        <> 
            <Container>
                <Row>
                    <Col lg={12} md={12}>
                        <Space direction='horizontal'>
                            <Button type="primary" onClick={() => { setNewCompanyVisible(true)}} icon={<Building/>}><b>AJOUTER UNE SOCIETE</b></Button>
                        </Space> 
                        <br/><br/>
                        <div className="cool-radius white-bg">
                            <Table responsive bordered stripped>
                                <thead>
                                    <tr>
                                        <th>Nom complet</th>
                                        <th>Nom court</th>
                                        <th>E-mail</th>
                                        <th>Tel</th>  
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {icList.map(ic =>
                                        <tr key={ic.id}>
                                            <td>{ic.label}</td>
                                            <td>{ic.short_name}</td>
                                            <td> 
                                                <Dropdown menu={{items : [
                                                        {
                                                            label: <span>{"RH : "+ic.email}</span>,
                                                            key: "m1",
                                                        },
                                                        {
                                                            label: <span>{"Facturation :"+ ic.email_1}</span>,
                                                            key: "m2",
                                                        },
                                                        {
                                                            label: <span>{"Commercial :"+ ic.email_2}</span> ,
                                                            key: "m3",  
                                                        }  
                                                    ]}}>
                                                    <a onClick={e => e.preventDefault()}>
                                                        <Space>Afficher <DownOutlined /></Space>
                                                    </a>   
                                                </Dropdown>
                                            </td>
                                            <td>{ic.telephone}</td> 
                                            <td>
                                                <Space direction="horizontal">
                                                    <Button type="default" onClick={() => {
                                                        setSelectedCompany(ic);
                                                        setShowEdit(true);
                                                    }} 
                                                    ><b><PencilSquare size={20}/></b></Button>
                                                <Button type="link" onClick={() => {setSelectedCompany(ic); setShowSenBroadcast(true);}}>
                                                        <MegaphoneFill size={20}/>
                                                    </Button>
                                                </Space>
                                            </td>
                                        </tr>
                                        )}
                                </tbody>
                            </Table>
                            {isDataLoading && <Skeleton active={true}/>}
                        </div>
                    </Col>
                </Row>
            </Container> 
            <Drawer
                open={newCompanyVisible} 
                width={370}
                destroyOnClose={true}     
                title="Ajouter une entreprise"
                onClose={() => { setNewCompanyVisible(false) }}   
                closable={true}>     
                     <NewCompany handler={() => {setDataChanged(true)}}/>
            </Drawer>
            {selectedCompany &&
                <>
                    <Drawer
                        open={showEdit} 
                        width={370}
                        destroyOnClose={true}      
                        title="Ajouter une entreprise"
                        onClose={() => { setShowEdit(false) }} 
                        closable={true}>     
                            <EditCompany company={selectedCompany} handler={() => {setDataChanged(true); setShowEdit(false)}}/>
                    </Drawer>
                    <Modal
                            open={showSendBroadcast} 
                            width={{
                            xs: '90%', 
                            sm: '80%',
                            md: '40%',   
                            lg: '40%',
                            xl: '30%', 
                            xxl: '30%', 
                            }}
                            footer={null}
                            destroyOnClose={true}     
                            title={<div><EnvelopeCheckFill size={28}/> {"Envoi un Bulk SMS à "+selectedCompany.label}</div>}
                            onCancel={() => { setShowSenBroadcast(false) }} 
                            closable={true}>     
                                <SendBroadcastSms company={selectedCompany} handler={() => {notification.success({message: "Ok!", description: "Opération Lancée !"}) ; setShowSenBroadcast(false); }}/> 
                        </Modal> 
                </>
            }
        </>
    );
}
export default Companies;