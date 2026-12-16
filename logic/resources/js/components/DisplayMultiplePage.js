import React, {useState, useEffect} from "react";
import { Alert, Tag, Tabs, Divider, Descriptions} from "antd";
import { Container, Row, Col } from "react-bootstrap";
import {Page, Document, pdfjs} from 'react-pdf'; 
import Moment from "react-moment";
import Common from "./includes/Common";
import {Folder2Open, Alexa, ShareFill} from "react-bootstrap-icons";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`; 

const DisplayMultiplePage = ({file_url, pageCount}) => {     
    const [numberOfPages, setNumberOfPages] = useState(null); 
    const [pageN, setPageN] = useState(1); 
    

    const onDocumentLoadSuccess = ({numberOfPages}) => {
        setNumberOfPages(numberOfPages);  
    }
    return ( 
        <>  
            {file_url!=null && 
                <>
                    <div className="eduBkg">
                        <Container> 
                            <Row>  
                                <Col>
                                    <div className="tr-white"> 
                                    <br/><br/>  
                                    {(file_url!=null) &&
                                        <Document file={file_url} onLoadSuccess={onDocumentLoadSuccess}>
                                            {Array.from(new Array(pageCount), (el, index) => ( 
                                            <Page renderTextLayer={false} renderAnnotationLayer={false} key={`page_${index + 1}`} pageNumber={index + 1} />
                                            ))}  
                                        </Document>      
                                    }  
                                    <Divider/>     
                                </div>          
                                </Col>   
                            </Row>
                        </Container>
                        {/*<DocViewer
                                            documents={[{uri: Common.baseUrl+file_url}]}  
                                            pluginRenderers={DocViewerRenderers}   
                                            language="fr"
                                            config={{
                                                header: {  
                                                disableHeader: false,
                                                disableFileName: true,
                                                },
                                            }}
                                        /> */}
                    </div>    
               </>
            } 
        </>
    );
}
export default DisplayMultiplePage;