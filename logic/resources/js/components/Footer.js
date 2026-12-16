import React from "react";
import {Container, Col, Row} from 'react-bootstrap';
import {Link} from 'react-router-dom';
import {Menu, Space, Button} from 'antd';
import {TwitterCircleFilled, FacebookFilled, InstagramFilled} from '@ant-design/icons';

const Footer = () => {
    return(
        <>
            <div className="first-footer-section">
                <Container>
                    <Row>
                        <Col lg={3} md={3} sm={4}>
                            <div className="footer-box">
                                <h4>Qui sommes-nous ?</h4>
                                <p>
                                    Guinnee Connect est la première plateforme qui aide à connecter les entrepreneurs aux opportunités.
                                </p>
                            </div>
                        </Col>
                        <Col lg={3} md={3} sm={4}>
                            <h4>Liens utiles</h4> 
                            <Link to='#'>Conditions générales d'utilisation</Link><br/>
                            <Link to='#'>Nos partenaires</Link><br/>
                            <Link to='#'>A propos</Link><br/>
                        </Col>   
                        <Col lg={3} md={3} sm={4}>
                            <div className="footer-box">
                                <h4>Nos réseaux sociaux</h4>
                                <Space direction='vertical'>
                                    <Button href='#' type='default' icon={<FacebookFilled />} > Page Facebook</Button>
                                    <Button href='#' type='default' icon={<TwitterCircleFilled />} > Page Twitter</Button>
                                    <Button href='#' type='default' icon={<InstagramFilled />} > Page Instagram</Button>
                                </Space>
                            </div>  
                        </Col>
                        <Col lg={3} md={3} sm={4}>
                        <div className="footer-box">
                                <h4>Nos services ?</h4>
                                <ul>
                                    <li><Link to='#'>Agence creative</Link></li>
                                    <li><Link to='#'>Publicité</Link></li>
                                </ul>
                            </div>    
                        </Col>
                    </Row>
                </Container>
            </div>
            <div className="second-footer-section">
                <Container>
                    <Row>
                        <Col>
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    )
}
export default Footer;