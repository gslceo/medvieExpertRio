import React, { useState, useEffect } from "react";
import Common from "../components/includes/Common";
import {Container, Row, Col} from 'react-bootstrap';
import {Space, Button, Alert, Tag, Divider} from 'antd';
import GslSkeleton from "../components/GslSkeleton";
import {CheckSquareFilled, DownloadOutlined, PhoneFilled, MailFilled, LinkOutlined} from '@ant-design/icons';

const AdPopupView = ({ad = null}) => {     

    return (
        <>   
        <Container>  
            <Row> 
                <Col lg={12} md={12} sm={12} xs={12}> 
                    <div className="white-bg" style={{padding: '15px', borderRadius: '0px 14px 14px 14px'}}>
                        {(ad) ?   
                            <Container>
                                <Row>
                                    <Col lg={9} md={7} sm={8} xs={12}>
                                    {(ad.adtype == 'ao') ? <h3 className="highlight">Avis d'appel d'offre</h3> : <h3 className="highlight">Appel à candiature</h3> }
                                        <h4>{ad.adlabel}</h4>    
                                        <Space direction='horizontal'> 
                                            <Tag icon={<CheckSquareFilled />} color="#108ee9">
                                            CLIENT : {(ad.enterprise_id==null)? ad.user.firstname + ' '+ ad.user.lastname : ad.enterprise.companyname}
                                                    {' '}
                                            </Tag>  
                                            <Tag color='#87d068'>SECTEUR:  {ad.domain.name}</Tag>
                                        </Space>
                                        <Tag color="#f50">{"DATE DE CLOTURE : " + new Date(ad.addeadline).toLocaleDateString(undefined, {month: 'long', day: 'numeric', year: 'numeric',})}</Tag>
                                        <div>
                                            <br/>
                                            <h4>DESCRIPTION DE L'AVIS</h4>
                                                {ad.addescription}     
                                        </div>
                                        <div style={{marginTop:'20px', padding: '10px', background: '#F2F3F4'}}>
                                            <b>Adresse : </b> {ad.adaddress} <br/> 
                                            <b>Zone : </b> {ad.adplace}      
                                        </div>  
                                    </Col>
                                    <Col>
                                        <Space direction='vertical'> 
                                             <Alert type="info" message={ad.adphone.slice(3)} banner />
                                             <Alert type="info" message={ad.ademail} banner />
                                            {(ad.adfilepath!=null) ? 
                                            <>
                                                <br/> 
                                                <Button href={ad.adfilepath} target='_blank' icon={<DownloadOutlined />} type='primary' danger>Fichier avis</Button>
                                            </>  
                                            :<></>}
                                        </Space>   
                                    </Col>
                                </Row>
                            </Container>
                        :
                        <GslSkeleton/>
                    }
                        </div>
                    </Col>
                    </Row>
                </Container>
            </>
    );
}
export default AdPopupView;