// outsource
import { useFee } from "@hooks";
import { Modal } from "antd";
import Title from "antd/es/typography/Title";
import { IoCloseCircleOutline } from "react-icons/io5";
import FeeDetail from "./components/fee_detail";
import { useState } from "react";
// components
// hooks
// function
// constants
// styled

const DialogFeeEdit = () => {
    // -------------------------- VAR ---------------------------
    const { handleChangeDialog, queryFeeDialog, useFeeDetail } = useFee();
    const { data } = queryFeeDialog;
    const { data: feeDetailData } = useFeeDetail(data?.data._id);
    // -------------------------- STATE -------------------------
    const [isEdit, setIsEdit] = useState(false);
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleChangeDialog(null);
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "FEE" && data?.action === "EDIT"}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Chi Tiết Cấu Hình Phí
                </Title>
            }
            footer={null}
            width={768}
            closeIcon={<IoCloseCircleOutline size={36} />}
            onCancel={handleClose}
        >
            {isEdit ? (
                <div>Edit Form Placeholder</div>
            ) : (
                <FeeDetail data={feeDetailData} setIsEdit={setIsEdit} />
            )}
        </Modal>
    );
};

export default DialogFeeEdit;
