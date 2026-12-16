import React, {useState, useEffect} from "react";
import {Container, Row, Col} from "react-bootstrap";
import {Statistic, Button, Divider, PageHeader, Skeleton, Breadcrumb} from 'antd';
import {UserOutlined, NotificationOutlined, AppstoreOutlined} from '@ant-design/icons';
import axios from 'axios';
import Common from "../../components/includes/Common";

const Dashboard = () => { 

    const [keyStats, setKeyStats] = useState({});
    useEffect(() => {
        axios.get(`${Common.baseApiUrl}getkeystats/${Common.currentUser.id.toString()}`)
        .then(response => {
            if(response.data.status == 200) {
                setKeyStats(response.data.stats);       
            }
        }).catch(error => { 
                console.log('Error');  
        }); 
    }, []);
    return(  
        <>
            <Breadcrumb style={{ margin: '8px 0' }}>
              <Breadcrumb.Item>Tableau de bord</Breadcrumb.Item> 
            </Breadcrumb>
            <div className="site-layout-background" style={{ padding: 24, minHeight: 360 }}>
            <Container> 
                {(Object.keys(keyStats).length === 0) ? 
                    <Skeleton active />
                :
                    <>
                        <Row>
                            <Col lg={4} md={4}>
                                <div className="focus-box-primary">
                                    <Statistic prefix={<UserOutlined />} title="Total utilisateurs" value={keyStats.total.usercount}/>
                                    <Button style={{ marginTop: 16 }} type="default">
                                        Gerer 
                                    </Button>  
                                </div>
                            </Col>
                            <Col lg={4} md={4}>
                                <Statistic prefix={<NotificationOutlined />} title="Total avis" value={keyStats.total.adscount}/>
                                <Button style={{ marginTop: 16 }} type="primary">
                                    Gerer 
                                </Button>   
                            </Col>
                            <Col lg={4} md={4}>
                            <Statistic prefix={<AppstoreOutlined />} title="Total entreprises" value={keyStats.total.companiescount}/>
                                <Button style={{ marginTop: 16 }} type="primary">
                                    Gerer  
                                </Button>        
                            </Col>
                        </Row>
                    </>
                }
                <Divider/>   

                {(Object.keys(keyStats).length === 0) ?  
                    <Skeleton active /> 
                :
                        <Row> 
                            <Col lg={6} md={6}>
                                <div className="focus-box-yellow">
                                    <PageHeader title="Jour - J" subTitle="Stats clés du jour" />
                                    <Row>
                                        <Col lg={4} md={4}> 
                                            <Statistic title="Nv(x) inscrit(s) jour" value={keyStats.day.usercount}/>
                                        </Col>
                                        <Col lg={4} md={4}>
                                            <Statistic title="Total Avis jour" value={keyStats.day.adscount}/>
                                        </Col>
                                        <Col lg={4} md={4}>
                                            <Statistic title="Actifs/jour" value={keyStats.day.activecount}/>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col lg={6} md={6}>
                                            <Statistic title="Total ets jour" value={keyStats.day.companiescount}/>
                                        </Col>
                                        <Col lg={6} md={6}>
                                            <Statistic title="Total abonnements" value={keyStats.day.subscriptionscount}/>
                                        </Col>
                                    </Row>
                                </div>    
                            </Col>
                            <Col lg={6} md={6}>
                                <PageHeader title="Semaine - S" subTitle="Stats clés de la semaine" />
                                    <Row>
                                        <Col lg={4} md={4}>
                                            <Statistic title="Nv(x) inscrit(s) semaine" value={keyStats.week.usercount}/>
                                        </Col>
                                        <Col lg={4} md={4}>
                                            <Statistic title="Total avis semaine" value={keyStats.week.adscount}/>
                                        </Col>
                                        <Col lg={4} md={4}>
                                            <Statistic title="Actifs/jour" value={keyStats.week.activecount}/>
                                        </Col>
                                    </Row> 
                                    <Row>
                                        <Col lg={6} md={6}> 
                                            <Statistic title="Total ets semaine" value={keyStats.week.companiescount}/>
                                        </Col>
                                        <Col lg={6} md={6}>
                                            <Statistic title="Total abonnements" value={keyStats.week.subscriptionscount}/>
                                        </Col>    
                                    </Row>  
                            </Col>    
                        </Row>
                }
                    <Divider/>
                    <PageHeader title="Mois - M" subTitle="Stats clés du mois courrant" />
                
                {(Object.keys(keyStats).length === 0) ? 
                    <Skeleton active />
                :
                <Row> 
                    <Col lg={3} md={3}>
                    <Statistic title="Nv(x) inscrit(s) Mois" value={keyStats.month.usercount}/>
                    </Col>
                    <Col lg={3} md={3}>
                        <Statistic title="Total avis Mois" value={keyStats.month.adscount}/>
                    </Col>
                    <Col lg={3} md={3}>
                        <Statistic title="Total ets mois" value={keyStats.month.companiescount}/>
                    </Col>
                    <Col lg={3} md={3}>
                        <Statistic title="Total abonnements" value={keyStats.month.subscriptionscount}/>
                    </Col>
                </Row>  
                }   
            </Container>     
            </div>
        </>
    );
}
export default Dashboard;