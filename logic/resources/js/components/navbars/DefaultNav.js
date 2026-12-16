import React, {useState} from "react";
import {Menu, Button, Space} from "antd";
import {ShieldLockFill, Speedometer, CupFill} from "react-bootstrap-icons";
import {Container, Row, Col} from "react-bootstrap";

const { SubMenu } = Menu;

const DefaultNav = ({handleConnectButton})=>{
    const [current, setCurrent] = useState('home');
    const [drawerVisible, setDrawerVisible] = useState(false);
    const hideDrawer = () => {
        setDrawerVisible(false);
    }
    const  handleClick = e => {
        setDrawerVisible(true);
      };
    return(
        <div className='nav-wrapper'>
            <Container>
                <Row> 
                    <Col lg={5} md={5} sm={12}> 
                        <div style={{padding: '0px', color: '#685C5C'}}><b>CliniqueAdmin</b>, Gestion sécurisée de données médicales</div>
                    </Col>  
                    <Col lg={{span: 2 , offset: 1}} md={{span: 2 , offset: 1}} sm={4} xs={4} className='ant-menu-horizontal'>  
                        <ShieldLockFill style={{color: "#685C5C"}} size={22}/><b style={{color: "#685C5C"}}>Sécurité</b>
                    </Col>
                    <Col lg={{span: 2}} md={{span: 2 ,}} sm={4} xs={4} className='ant-menu-horizontal'>  
                        <Speedometer style={{color: "#685C5C"}} size={25}/><b style={{color: "#685C5C"}}>Performance</b>
                    </Col>
                    <Col lg={{span: 2}} md={{span: 2 ,}} sm={4} xs={4} className='ant-menu-horizontal'>  
                        <CupFill style={{color: "#685C5C"}} size={25}/><b style={{color: "#685C5C"}}>Ergonomie</b>
                    </Col>     
                </Row>
            </Container> 
        </div>
    );
}
export default DefaultNav; 