// outsource
import {
    Col,
    Collapse,
    Flex,
    Input,
    Modal,
    Row,
    Tooltip,
    Typography
} from "antd";
import { IoCloseCircleOutline } from "react-icons/io5";
import dayjs from "dayjs";
import lodash from "lodash"
// components
import { Action } from "@components";
// hooks
import { useSystem } from "@hooks";
// function
import { useTruncate } from "@utils";
// constants
import { FORMAT_DATE } from "@contants";
import { useMemo } from "react";
// styled

const { Title, Text } = Typography;
const { TextArea } = Input;

const DialogAuditLog = () => {
    // -------------------------- VAR ---------------------------
    const { queryAuditlogDialog, handleDialogDetail } = useSystem();
    const { data } = queryAuditlogDialog;
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleDialogDetail(null);
    };
    const diff = useMemo(() => {
        if( lodash.isEmpty(data?.newValue)) return data?.oldValue
        if( lodash.isEmpty(data?.oldValue)) return data?.newValue
        return lodash.pickBy(data?.newValue, (value, key) => {
            return !lodash.isEqual(value, data?.oldValue[key]);
        })
    },[data?.newValue, data?.oldValue])
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(data)}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Audit Log
                </Title>
            }
            footer={null}
            width={768}
            closeIcon={<IoCloseCircleOutline size={36} />}
            onCancel={handleClose}
        >
            <Row gutter={[32, 32]} className='mt-16'>
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>ID</Text>
                        <Tooltip title={data?._id}>
                            <Text strong copyable={{ text: data?._id }}>
                                {useTruncate(data?._id, 3, 3)}
                            </Text>
                        </Tooltip>
                    </Flex>
                </Col>
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Người thực hiện</Text>
                        <Tooltip title={data?.performedBy?.email}>
                            <Text
                                strong
                                copyable={{ text: data?.performedBy?.email }}
                            >
                                {useTruncate(data?.performedBy?.email, 3, 3)}
                            </Text>
                        </Tooltip>
                    </Flex>
                </Col>
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center' wrap>
                        <Text>Ngày thực hiện</Text>
                        <Text strong>
                            {dayjs(data?.createdAt).format(FORMAT_DATE)}
                        </Text>
                    </Flex>
                </Col>
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Hành động</Text>
                        <Action action={data?.action} />
                    </Flex>
                </Col>
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Module</Text>
                        <Text strong>{data?.entity}</Text>
                    </Flex>
                </Col>
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center' wrap>
                        <Text>Vai trò</Text>
                        {data?.performedBy?.roles.map((item, key) => {
                            return (
                                <Text key={key} code>
                                    {item}
                                </Text>
                            );
                        })}
                    </Flex>
                </Col>
                <Col span={24}>
                    <Collapse items={[
                       {
                            key: '1',
                            label: (
                                <Text copyable={{text: data?.newValue}}>Dữ liệu mới</Text>
                            ),
                            children: (
                                <TextArea
                                    value={JSON.stringify(data?.newValue, null, 2)}
                                    rows={5}
                                    readOnly
                                    style={{
                                        fontFamily: "monospace",
                                        whiteSpace: "pre",
                                    }}
                                />
                            ),
                        },
                        {
                            key: '2',
                            label: (
                                <Text copyable={{text: data?.oldValue}}>Dữ liệu cũ</Text>
                            ),
                            children: (
                                <TextArea
                                    value={JSON.stringify(data?.oldValue, null, 2)}
                                    rows={5}
                                    readOnly
                                    style={{
                                        fontFamily: "monospace",
                                        whiteSpace: "pre",
                                    }}
                                />
                            ),
                        },
                        {
                            key: '3',
                            label: (
                                <Text copyable={{text: data?.oldValue}}>Dữ liệu đã thay đổi</Text>
                            ),
                            children: (
                                <TextArea
                                    value={JSON.stringify(diff, null, 2)}
                                    rows={5}
                                    readOnly
                                    style={{
                                        fontFamily: "monospace",
                                        whiteSpace: "pre",
                                    }}
                                />
                            ),
                        },
                    ]} />
                </Col>
            </Row>
        </Modal>
    );
};
export default DialogAuditLog;
