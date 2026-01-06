// outsource
import {
    Form,
    Space,
    Typography,
    Upload,
    message,
    type GetProp,
    type UploadProps,
} from "antd";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { IoAddSharp } from "react-icons/io5";
import { RiLoader2Line } from "react-icons/ri";
// components
// hooks
// function
// constants
import { MOCK_API } from "@contants";
// styled

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];

const getBase64 = (img: FileType, callback: (url: any) => void) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => callback(reader.result as string));
    reader.readAsDataURL(img);
};

const { Text } = Typography;

const Logo: React.FC<{
    name?: string;
    label?: string;
    imgUrl?: string | null;
    trigger?: number;
    isPageEdit?: boolean;
    isEdit?: boolean;
}> = ({ name, label, imgUrl, trigger, isPageEdit, isEdit }) => {
    // -------------------------- VAR ----------------------------
    const form = Form.useFormInstance();
    // -------------------------- STATE --------------------------
    const [loading, setLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>();
    // -------------------------- FUNCTION -----------------------
    const checkFile = (file: { type: string; size: number }) => {
        const isJpgOrPng =
            file.type === "image/jpeg" || file.type === "image/png";
        if (!isJpgOrPng) {
            message.error("Bạn chỉ có thể tải lên tệp JPG/PNG!");
        }
        const isLt5M = file.size / 1024 / 1024 < 5;
        if (!isLt5M) {
            message.error("Hình ảnh phải nhỏ hơn 5 MB!");
        }
        return isJpgOrPng && isLt5M;
    };
    const handleChange: UploadProps["onChange"] = (info) => {
        setLoading(true);
        setTimeout(() => {
            getBase64(info?.file?.originFileObj as FileType, (url) => {
                setLoading(false);
                setImageUrl(url);
                form.setFieldValue("logo", info?.file);
            });
        }, 1000);
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        setImageUrl(imgUrl);
    }, [imgUrl]);

    useEffect(() => {
        if (trigger) {
            setImageUrl(imgUrl);
        }
    }, [imgUrl, trigger]);
    // -------------------------- RENDER ------------------------
    const uploadButton = (
        <button
            style={{ border: 0, background: "none", color: "#000" }}
            type='button'
        >
            {loading ? (
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        repeat: Infinity,
                        duration: 1,
                        ease: "linear",
                    }}
                >
                    <RiLoader2Line />
                </motion.div>
            ) : (
                <IoAddSharp />
            )}
            <div style={{ marginTop: 8 }}>Tải hình ảnh</div>
        </button>
    );
    // -------------------------- MAIN ---------------------------
    return (
        <Form.Item
            label={`${label ?? "Logo"}`}
            name={`${name ?? "logo"}`}
            labelCol={{ span: 24 }}
            wrapperCol={{ span: 24 }}
            labelAlign='left'
        >
            <Space direction='vertical'>
                <Upload
                    name='avatar'
                    className='avatar-uploader'
                    listType='picture-card'
                    showUploadList={false}
                    action={MOCK_API}
                    beforeUpload={checkFile}
                    onChange={handleChange}
                    accept='.png, .jpg'
                    disabled={isPageEdit && !isEdit}
                >
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt='avatar'
                            style={{
                                width: "100%",
                                height: "100%",
                                overflow: "hidden",
                            }}
                        />
                    ) : (
                        uploadButton
                    )}
                </Upload>
                <Text className='fs-12' type='secondary'>
                    Chấp nhận hình ảnh có định dạng PNG hoặc JPG
                </Text>
            </Space>
        </Form.Item>
    );
};
export default Logo;
