import React from "react";
import {Toast, ToastContainer} from 'react-bootstrap';

const GslToast = ({show = true, onClose = null, delay = 3000, icon = null, header = null, message, position ='bottom-start', variant = 'warning', closable = false}) => {
    return(
        <>
            <ToastContainer position={position} className="p-3">
                <Toast onClose={onClose} bg={variant} delay={delay} autohide show={show} closable={closable}> 
                {(header!=null) && 
                <Toast.Header> 
                    {icon!= null && <icon size={16}/>}
                    <strong className="me-auto">{header}</strong>
                </Toast.Header>
                }
                <Toast.Body>{message}</Toast.Body> 
                </Toast>
            </ToastContainer>
        </>
    );
}
export default GslToast;