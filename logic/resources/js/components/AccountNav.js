import React, {useState} from "react";
import {Menu, Button, PageHeader, Descriptions, Divider } from "antd";
import {MegaphoneFill, DoorOpenFill, PlusSquareFill, Link as LinkIcon, QuestionSquareFill, HouseFill, GearFill, Power} from 'react-bootstrap-icons';
import { Container, Row, Col } from "react-bootstrap";  
import {Link} from 'react-router-dom';
import axios from 'axios';
import Common from "./includes/Common";

const AccountNav = () => {
    const [isOut, setIsOut] = useState(false);
    const handleClick = e => {  
        if(e.key=='leave'){ 
            const fd = new FormData();
            axios.post(Common.baseApiUrl+'logout', fd)     
            .then(result=>{
                localStorage.removeItem('userData');
                localStorage.clear();      
                setIsOut(true); 
                window.location.replace('/'); 
            });  
        } 
    }         
    return(
        <>
            <PageHeader
                className="site-page-header"
                title={Common.currentUser.mobile.slice(3)}
                subTitle="Bonjour!" 
                extra={[
                    <Button type='primary' icon={ <PlusSquareFill size={17}/> } key="3">  Annonce </Button>,
                    <Button type='primary' icon={ <PlusSquareFill size={17}/> } key="2">  Abonnement </Button>
                  ]} 
                >    
        </PageHeader>   
        <Container> 
            <Row> 
                <Col lg={6} md={6} sm={6} xs={6}>
                    <div className="mobile-nav-item">  
                        <Link to='/#'> 
                            <span><HouseFill size={22}/></span>
                            <b>Accueil</b>
                        </Link>
                    </div>
                </Col>
                <Col lg={6} md={6} sm={6} xs={6}> 
                    <div className="mobile-nav-item">
                        <Link to='/ads'>
                            <span><MegaphoneFill size={22}/></span> 
                            <b>Annonces</b> 
                        </Link>
                    </div>
                </Col>
                <Col lg={6} md={6} sm={6} xs={6}>
                    <div className="mobile-nav-item">
                        <Link to='/entreprises'>
                            <span><DoorOpenFill size={22}/></span>
                            <b>Entreprises</b>
                        </Link>
                    </div>
                </Col>
                <Col lg={6} md={6} sm={6} xs={6}>
                    <div className="mobile-nav-item">
                        <Link to='/help'>
                            <span><QuestionSquareFill size={22}/></span>
                            <b>Aide</b> 
                        </Link>
                    </div>
                </Col>
            </Row>

            <Divider/>  

            {(Common.isOn=='true') &&
                <Row>
                    <Col lg={6} md={6} sm={6} xs={6}>
                        <div className="mobile-nav-item">  
                            <Link to='/compte/profil'>
                                <span><GearFill size={22}/></span>
                                <b>Paramètres</b>   
                            </Link>    
                        </div>
                    </Col>
                    <Col lg={6} md={6} sm={6} xs={6}> 
                        <div className="mobile-nav-item">
                            <Link to='/compte/companies'>
                                <span><DoorOpenFill size={22}/></span> 
                                <b>Mes Entreprises</b>
                            </Link>
                        </div>
                    </Col>
                    <Col lg={6} md={6} sm={6} xs={6}>
                        <div className="mobile-nav-item">
                            <Link to='/compte/ads'>
                                <span><MegaphoneFill size={22}/></span>
                                <b>Mes Avis</b>
                            </Link>  
                        </div>
                    </Col>  
                    <Col lg={6} md={6} sm={6} xs={6}>
                        <div className="mobile-nav-item">
                            <Link to='/subscriptions'>
                                <span><LinkIcon size={22}/></span>
                                <b>Mes Abonnements</b>
                            </Link>  
                        </div>
                    </Col>  
                </Row>    
            }
        </Container>
    <Menu style={{width:'260px'}} onClick={handleClick}>     
        <Menu.Item icon={<Power size={15} />} key="leave">Se deconnecter</Menu.Item>  
    </Menu>
        </>
    )
}
export default AccountNav;