import React, {useState} from "react";
import {Col, Row, Container} from "react-bootstrap";
import {Image} from "antd";
import Common from "../components/includes/Common";

const EmployeeId = () => {
    return(
        <Container>
            <Row>
                <Col>
                    <div style={{textAlign: "center"}}>
                        <Image src="/drawables/mvl.png" width="150px"/> 
                    </div>
                </Col>
            </Row> 
        </Container>
    );
}
export default EmployeeId;