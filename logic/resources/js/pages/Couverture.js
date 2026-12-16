import React from "react";
import {Container, Row, Col} from "react-bootstrap";
import {Form, Input, Button, Select} from 'antd';

const Couverture = () => {
    const onFinish = (value) => {

    }
    return(
        <>
            <Container style={{marginTop: '25px'}}>
                <Row> 
                    <Col lg={7} md={7}>
                        <div className="cool-radius white-bg">    
                              
                        </div>
                    </Col>
                    <Col lg={5} md={5}> 
                            <div className="cool-radius" style={{background: '#2658A4'}}>
                                <Form onFinish={onFinish} layout='horizontal'>

                                </Form> 
                            </div> 
                    </Col>  
                </Row>
            </Container>
        </>
    )
};
export default Couverture;