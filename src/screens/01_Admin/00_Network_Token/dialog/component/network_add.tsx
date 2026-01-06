// outsource
import { Logo } from "@components";
import { Form, Input, InputNumber } from "antd";
import { Fragment } from "react";
// components
// hooks
// function
// constants
// styled

const NetworkAdd = () => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Fragment>
            <Form.Item
                label='ChainID'
                name='chainId'
                rules={[{ required: true, message: "ChainID không được rỗng" }]}
            >
                <InputNumber
                    placeholder='Nhập ChainID'
                    controls={false}
                    size='large'
                    precision={0}
                    className="w-full"
                />
            </Form.Item>
            <Form.Item
                label='Tên Network'
                name='networkName'
                rules={[
                    { required: true, message: "Tên Network không được rỗng" },
                    { type:"string", max: 128, message: 'Tên Network không quá 128 ký tự'}
                ]}
            >
                <Input
                    placeholder='Nhập tên Network'
                    size='large'
                    className="w-full"
                />
            </Form.Item>
            <Form.Item
                label='Block bắt đầu quét'
                name='startScanerBlock'
                rules={[
                    { required: true, message: "Block bắt đầu quét không được rỗng" },
                    { type: "number", min: 0, message: 'Block bắt đầu quét lớn hơn 0'}
                ]}
            >
                <InputNumber
                    placeholder='Nhập block bắt đầu quét'
                    controls={false}
                    size='large'
                    precision={0}
                    className="w-full"
                />
            </Form.Item>
            <Form.Item
                label='RPC'
                name='rpc'
                rules={[
                    { required: true, message: "RPC không được rỗng" },
                    { type:"string", max: 256, message: 'RPC không quá 256 ký tự'}
                ]}
            >
                <Input
                    placeholder='Nhập RPC'
                    size='large'
                    className="w-full"
                />
            </Form.Item>
            <Form.Item
                label='RPC Scan'
                name='rpcScan'
                rules={[
                    { required: true, message: "RPC scan không được rỗng" },
                    { type:"string", max: 256, message: 'RPC scan không quá 256 ký tự'}
                ]}
            >
                <Input
                    placeholder='Nhập RPC Scan'
                    size='large'
                    className="w-full"
                />
            </Form.Item>
            <Logo />
        </Fragment>
    );
};
export default NetworkAdd;
