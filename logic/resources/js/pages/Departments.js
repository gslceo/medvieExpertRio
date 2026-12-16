import React, {useState, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Button, Space, Drawer, message, Tree} from 'antd';
import {NodePlusFill, XSquareFill} from 'react-bootstrap-icons';
import NewDepartment from "../components/forms/NewDepartment";
import NewService from "../components/forms/NewService";
import NewExam from "../components/forms/NewExam";
import Common from "../components/includes/Common";

const Departments = () => {
    const [isNewDeptFormVisible, setIsNewDeptFormVisible] = useState(false);
    const [isNewServiceFormVisible, setIsNewServiceFormVisible] = useState(false);
    const [isNewItemFormVisible, setIsNewItemFormVisible] = useState(false);
    const [serviceTree, setServiceTree] = useState([]);
    const [dataChanged, setDataChanged] = useState(false);

    useEffect(() => {
        axios.get(Common.baseApiUrl+'getservicetree')
            .then(response => {
                if(response.data.status == 200){
                    response.data.services.forEach(d => {
                        setServiceTree(prev => [
                            ...prev,
                            {
                                title : d.label, 
                                key: 'd'+d.id.toString(),
                                children : d.services.map( function(s) {
                                    return {
                                        title: s.label,
                                        key: "s"+s.id.toString(),
                                        children: s.medical_items.map(function(m) {
                                            return {
                                                title: m.label,
                                                key: "m"+m.id.toString(),  
                                            }
                                        })
                                    };
                                })
                            }
                        ]);
                    });
                }
            }).catch(error => {
                message.error({content: 'Une erreur est survenue', delay: 4});
            }).finally(() => { 

            });
    },[dataChanged])
    return( 
        <>
            <Container>
                <Row>
                    <Col  lg={3} md={3} sm={9}>
                        <Space direction='vertical'>
                            <Button size='large' type='primary' style={{width: '98%'}} icon={<NodePlusFill size={26}/>} onClick={() => { setIsNewDeptFormVisible(true); }}>Ajouter Deptm</Button>
                            <Button size='large' type='primary' style={{width: '98%'}} icon={<NodePlusFill size={26}/>} onClick={() => { setIsNewServiceFormVisible(true); }}>Ajouter Service</Button>
                            <Button size='large' type='primary' style={{width: '98%'}} icon={<NodePlusFill size={26}/>} onClick={() => { setIsNewItemFormVisible(true); }}>Ajouter un examen</Button>
                        </Space> 
                    </Col> 
                    <Col lg={7} md={7} sm={9}>
                        <div className="white-bg cool-radius">
                            <Tree
                                showLine={true}
                                showIcon={true}
                                defaultExpandAll={true}  
                                autoExpandParent={true}   
                                defaultExpandParent={true}
                                treeData={serviceTree} 
                            />
                        </div>
                    </Col>
                </Row>
            </Container> 
            <Drawer
                open={isNewDeptFormVisible} 
                closeIcon={<XSquareFill size={25}/>}    
                width={370}      
                destroyOnClose={true}
                title="Ajouter un département"
                onClose={() => { setIsNewDeptFormVisible(false) }} 
                closable={true}>     
                    <NewDepartment handler={() => {setDataChanged(true)}}/>
            </Drawer>  
            <Drawer
                open={isNewServiceFormVisible}    
                closeIcon={<XSquareFill size={25}/>}        
                width={370}         
                destroyOnClose={true}  
                title="Ajouter un service" 
                onClose={() => { setIsNewServiceFormVisible(false) }}   
                closable={true}>       
                    <NewService handler={() => {setDataChanged(true)}}/>  
            </Drawer>
            <Drawer
                open={isNewItemFormVisible}     
                closeIcon={<XSquareFill size={25}/>}         
                width={370}         
                destroyOnClose={true}   
                title="Ajouter un examen" 
                onClose={() => { setIsNewItemFormVisible(false) }}   
                closable={true}>       
                    <NewExam handler={() => {setDataChanged(true)}}/> 
            </Drawer> 
        </>
    );
}
export default Departments;