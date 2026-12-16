import React from "react";
import {PencilFill, TrashFill} from 'react-bootstrap-icons';
import {Card, Avatar} from 'antd';

const {Meta} = Card;
const AccountBox = ({account}) => {
    return (
        <Card key={account.id}
                        style={{ width: '100%', marginTop: 10 }}
                        actions={[
                          <PencilFill size={20} key="edit" />,
                          <TrashFill size={20} key="ellipsis" />,
                        ]}
                      >  
                          <Meta
                            avatar={account.logo!=null ? <Avatar src={account.logo} /> : <div style={{background: 'red', borderRadius: '30px', padding: '30px'}}>INN</div> }
                            title={account.label}
                            description="Vous avez 23 dossiers medicaux sur ce compte"
                          />
                      </Card>  
    );
}
export default AccountBox;