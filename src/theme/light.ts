import type { ThemeConfig } from "antd";

const theme: ThemeConfig = {
    token: {
        colorBgLayout: "#f8fafd",
        fontSize: 16,
        colorText: "#000000",
        colorTextDescription: "#A6A9B9",
        controlHeight: 40
    },
    components: {
        Layout: {
            colorBgLayout: "#f8fafd",
            headerBg: "transparent"
        },
        Menu: {
            itemBg: "transparent",
            horizontalItemSelectedColor: "#024BB9",
            colorText: "#000",
            itemDisabledColor: "#BDBDBD",
            popupBg: "#fafafa",
            borderRadiusLG: 12,
            subMenuItemBorderRadius: 6,
            itemActiveBg: "#FFFFFF0F",
            itemSelectedColor: "#024BB9",
            itemSelectedBg: "transparent",
            lineWidth: 0,
            lineWidthFocus: 0,
        },
        FloatButton: {
            colorPrimary: "#024BB9",
            colorPrimaryHover: "#024BB9"

        },
        Divider: {
            colorSplit: "#d9d9d9",
            margin: 0
        },
        Typography: {
            colorText: "#000000",
            fontSizeHeading1: 40,
            colorTextDescription: "#212529bf",
            colorPrimary: "#DC960C",
            colorSuccess: "#71D10A",
            titleMarginBottom: 0,
            titleMarginTop: 0,
        },
        Input: {
            controlHeightLG: 52,
            borderRadius: 12,
            borderRadiusLG: 12,
            colorBgContainer: "#f5f5f6",
            colorBorder: "#f5f5f6",
            paddingInlineLG: 20,
            colorTextPlaceholder: "#bfbfbf",
            paddingBlockLG: 11,
            paddingXXS: 8,
            colorPrimaryActive: "#f5f5f6",
            colorPrimaryHover: "#f5f5f6",
            activeBorderColor: "#f5f5f6",
            colorText: "#000",
            addonBg: "#f5f5f6",
            activeShadow: "transparent",
        },
        Button: {
            colorPrimary: "#024BB9",
            colorPrimaryHover: "#024BB9",
            colorBorder: "#024BB9",
            controlHeightLG: 52,
            colorPrimaryActive: "#024BB9",
            colorTextDisabled: "#000",
            colorBgContainerDisabled: "#E6E8EC", 
            controlHeight: 42,
            controlHeightSM: 32,
            colorBgContainer: "#FFFFFF1A",
            textTextColor: "#024BB9",
            colorText: "#024BB9",
            borderColorDisabled: "transparent",
            contentFontSizeSM: 14,
        },
        Modal: {
            colorBgMask: "#07050099",
            contentBg: "white",
            headerBg: "white",
            footerBg: "white",
            boxShadow: "2px 4px 8px 0px #07050066",
            borderRadiusLG: 20,
            borderRadiusSM: 20,
            lineType: "solid",
            lineWidth: 1,
        },
        InputNumber: {
            controlHeightLG: 52,
            borderRadius: 12,
            borderRadiusLG: 12,
            colorBgContainer: "#f5f5f6",
            colorBorder: "#f5f5f6",
            paddingInlineLG: 20,
            colorTextPlaceholder: "#bfbfbf",
            paddingBlockLG: 11,
            paddingXXS: 8,
            colorPrimaryActive: "#f5f5f6",
            colorPrimaryHover: "#f5f5f6",
            activeBorderColor: "#f5f5f6",
            colorText: "#000",
            addonBg: "#f5f5f6",
            activeShadow: "transparent",
        },
        Dropdown: {
            colorBgElevated: "#070500",
            paddingXXS: 8
        },
        Popover: {
            colorBgElevated: "white",
            boxShadowSecondary: "0px 4px 18px 2px #0001071A",
            borderRadiusLG: 12,
            titleMinWidth: 240
        },
        Spin: {
            colorPrimary: "#DC960C",
        },
        Pagination: {
            itemActiveBg: "#024BB9",
            colorBgContainer: "#FFFFFF1A",
            colorText: "#8c8c8c",
            colorPrimary: "white",
            lineWidth: 0,
            colorBgTextHover: "#EFEFEF",
            colorPrimaryHover: "white",
            itemBg: "#EFEFEF", 
            borderRadius: 100,
            controlHeightSM: 32
        },
        Checkbox: {
            controlInteractiveSize: 18,
            colorBgContainer: "#FFFFFF1A",
            colorPrimary: "#024BB9",
            colorPrimaryHover: "#024BB9",
            colorBorder: "#024BB9"
        },
        Select: {
            colorBgContainer: "#f5f5f6",
            activeBorderColor: "#FFFFFF33",
            controlHeightLG: 52,
            hoverBorderColor: "#f5f5f6",
            colorBorder: "#f5f5f6",
            colorBgElevated: "white",
            optionSelectedBg: "white",
            colorText: "#000",
            colorTextQuaternary: "#ccc",
            colorTextPlaceholder: "#A6A9B9",
            borderRadiusLG: 12,
        },
        Drawer: {
            colorBgElevated: "white"
        },
        Notification: {
            colorPrimaryBorder: "red"
        },
        DatePicker: {
            colorBgContainer: "#f5f5f6",
            colorBorder: "#f5f5f6",
            controlHeightLG: 52,
            borderRadius: 12,
            paddingInline: 20,
            colorTextPlaceholder: "#A6A9B9",
            activeBorderColor: "#f5f5f6",
            colorBgElevated: "white",
            colorTextDisabled: "#000",
            colorPrimary: "#A6A9B9",
            cellHoverBg: "#FFFFFF1A",
            controlItemBgActive: "#A6A9B9",
            boxShadowSecondary: "transparnent",
            hoverBorderColor:"#f5f5f6",
            activeShadow: "transparnent",
        },
        Form: {
            labelColor: "#A6A9B9",
        },
        Progress: {
            colorText: "white"
        },
        Card: {
            borderRadiusLG: 24,
            boxShadowTertiary: "2px 4px 8px 0px #07050033;"
        },
        Message: {
            zIndexPopup: 10000
        }
    }
}

export default theme

