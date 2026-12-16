import React from "react";
import { Skeleton, Space} from 'antd';

const GslSkeleton = () => {
    return(
        <>
            <Space>
            <Skeleton.Button active={true} size='small' shape='round' block />
            <Skeleton.Avatar active={true} size='small' shape='round' />
            <Skeleton.Input style={{ width: 200 }} active={true} size='small' />
            </Space>
            <br />
            <br />
            <Skeleton.Button active={true} size={true} shape='round' block />
            <br />
            <br />
            <Skeleton.Image />
        </>
    );
}
export default GslSkeleton;