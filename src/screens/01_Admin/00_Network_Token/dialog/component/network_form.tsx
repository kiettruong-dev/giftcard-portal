// outsource
import {
    Col,
    Form,
    Input,
    InputNumber,
    Row,
    Select,
    Switch
} from "antd";
// components]
import { Logo, Rpsc } from "@components";
import { formatterInputNumber, parserInputNumber } from "@utils";
// hooks
// function
// constants
// styled

const NetworkForm = ({
    trigger,
    imgUrl,
    isPageEdit,
}: {
    trigger?: number;
    imgUrl?: string;
    isPageEdit?: boolean;
}) => {
    // -------------------------- VAR ---------------------------
    const form = Form.useFormInstance()
    const option = [
        { label: "Đang hoạt động", value: true },
        { label: "Ngừng hoạt động", value: false },
    ];
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32, 0]}>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='ChainID'
                    name='chainId'
                    rules={[
                        { required: true, message: "ChainID không được rỗng" },
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập ChainID'
                        controls={false}
                        size='large'
                        precision={0}
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Tên Network'
                    name='chainName'
                    rules={[
                        {
                            required: true,
                            message: "Tên Network không được rỗng",
                        },
                        {
                            type: "string",
                            max: 128,
                            message: "Tên Network không quá 128 ký tự",
                        },
                    ]}
                >
                    <Input
                        placeholder='Nhập tên Network'
                        size='large'
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Symbol'
                    name='symbol'
                    rules={[
                        {
                            required: true,
                            message: "Symbol không được rỗng",
                        },
                        {
                            type: "string",
                            max: 18,
                            message: "Symbol không quá 18 ký tự",
                        },
                    ]}
                >
                    <Input
                        placeholder='Nhập symbol'
                        size='large'
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Mức phí gas tối thiểu'
                    name='nativeBalanceThreshold'
                    rules={[
                        {
                            required: true,
                            message: "Mức phí gas tối thiểu không được rỗng",
                        },
                        {
                            type: "number",
                            min: 0,
                            message: "Mức phí gas tối thiểu lớn hơn 0",
                        },
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập mức phí gas tối thiểu'
                        controls={false}
                        size='large'
                        formatter={formatterInputNumber}
                        parser={(value) => parserInputNumber(value, 6)}
                        precision={6}
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Block bắt đầu quét'
                    name='startBlock'
                    rules={[
                        {
                            required: true,
                            message: "Block bắt đầu quét không được rỗng",
                        },
                        {
                            type: "number",
                            min: 0,
                            message: "Block bắt đầu quét lớn hơn 0",
                        },
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập block bắt đầu quét'
                        controls={false}
                        size='large'
                        precision={0}
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            { isPageEdit &&
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Form.Item
                        label='Block quét gần nhất'
                        name='lastScannedBlock'
                        dependencies={['startBlock']}
                        rules={[
                            {
                                required: true,
                                message: "Block quét gần nhất không được rỗng",
                            },
                            {
                                type: "number",
                                min: 0,
                                message: "Block quét gần nhất lớn hơn 0",
                            },
                            {
                                validator: (_, value) => {
                                  const startBlock = form.getFieldValue('startBlock')
                                  if (typeof startBlock === 'number' && value <= startBlock) {
                                    return Promise.reject('Block quét gần nhất không được nhở hơn block bắt đầu quét')
                                  }
                                  return Promise.resolve()
                                }
                            }
                        ]}
                    >
                        <InputNumber
                            placeholder='Nhập block quét gần nhất'
                            controls={false}
                            size='large'
                            precision={0}
                            className='w-full'
                        />
                    </Form.Item>
                </Col>
            }
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Block Explorer'
                    name='explorerUrl'
                    rules={[
                        {
                            required: true,
                            message: "Block Explorer không được rỗng",
                        },
                    ]}
                >
                    <Input
                        placeholder='Nhập block explorer'
                        size='large'
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Testnet'
                    name='isTestnet'
                    initialValue={false}
                >
                    <Switch size='default' />
                </Form.Item>
            </Col>
            {isPageEdit && (
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Form.Item label='Trạng thái' name='isActive'>
                        <Select
                            className='w-full'
                            options={option}
                            size='large'
                        />
                    </Form.Item>
                </Col>
            )}
            { !isPageEdit &&
                <Col span={24}>
                    <Rpsc />
                </Col>
            }
            <Col span={24}>
                <Form.Item
                    label='RPC Scan'
                    name='rpcScan'
                    rules={[
                        { required: true, message: "RPC scan không được rỗng" },
                        {
                            type: "string",
                            max: 256,
                            message: "RPC scan không quá 256 ký tự",
                        },
                    ]}
                >
                    <Input
                        placeholder='Nhập RPC Scan'
                        size='large'
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col span={24}>
                <Form.Item
                    label='Địa chỉ contract e-voucher'
                    name='paymentContractAddress'
                    rules={[
                        {
                            required: true,
                            message:
                                "Địa chỉ contract e-voucher không được rỗng",
                        },
                    ]}
                >
                    <Input
                        placeholder='Nhập địa chỉ contract e-voucher'
                        size='large'
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col span={24}>
                <Logo trigger={trigger} imgUrl={imgUrl} />
            </Col>
        </Row>
    );
};
export default NetworkForm;
